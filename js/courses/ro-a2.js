// OpenFluent: Romanian, A2 (units 11–20).
(() => {
const C = window.OL_COURSES.ro;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'Describe symptoms and book a visit', `
    <h3>What hurts?</h3>
    <p>The body part controls the verb. Compare <b>mă doare capul</b> (my head hurts) and <b>mă dor ochii</b> (my eyes hurt).</p>
    <h3>Since when?</h3>
    <p>Use the present with <b>de</b> for an ongoing symptom. <b>Tușesc de ieri</b> means “I have been coughing since yesterday”.</p>`, [
    L('Body', [
      ['cap', 'head'],
      ['ochi', 'eye', 'eyes'],
      ['mână', 'hand'],
      ['picior', 'leg', 'foot'],
      ['spate', 'back'],
      ['mă doare', 'it hurts me'],
    ], [
      ['Mă doare capul.', 'My head hurts.', 'I have a headache.'],
      ['Mă dor ochii.', 'My eyes hurt.', 'My eyes ache.'],
      ['Te doare mâna?', 'Does your hand hurt?'],
      ['Mă doare un picior.', 'One of my legs hurts.', 'My leg hurts.'],
      ['Nu mă mai doare spatele.', 'My back no longer hurts.', 'My back does not hurt anymore.'],
    ]),
    L('At the clinic', [
      ['medic', 'doctor'],
      ['programare', 'appointment'],
      ['febră', 'fever'],
      ['tușesc', 'I cough'],
      ['farmacie', 'pharmacy'],
      ['răcit', 'ill with a cold'],
    ], [
      ['Am o programare la medic.', "I have a doctor's appointment.", 'I have an appointment with the doctor.'],
      ['Ai febră?', 'Do you have a fever?'],
      ['Tușesc de ieri.', 'I have been coughing since yesterday.'],
      ['Farmacia e lângă gară.', 'The pharmacy is next to the station.'],
      ['Sunt răcit.', 'I have a cold.', '~Sunt răcită.'],
    ]),
    L('Rest', [
      ['obosit', 'tired'],
      ['mă odihnesc', 'I rest'],
      ['sănătos', 'healthy'],
      ['plimbare', 'walk (outing)'],
      ['destul', 'enough', 'quite'],
      ['devreme', 'early'],
    ], [
      ['Sunt foarte obosit.', 'I am very tired.', '~Sunt foarte obosită.'],
      ['Mă odihnesc puțin.', 'I am resting for a bit.', 'I am taking a short break.'],
      ['Mănânc sănătos.', 'I eat healthily.', 'I eat healthy food.'],
      ['Facem o plimbare?', 'Shall we go for a walk?', 'Shall we take a walk?'],
      ['Mă culc devreme, dar nu dorm destul.', 'I go to bed early but I do not sleep enough.'],
    ]),
  ], { title: 'La telefon', lines: [
    ['Ana', 'Aș vrea o programare pentru fiul meu.', 'I would like an appointment for my son.'],
    ['Mihai', 'Ce vârstă are?', 'How old is he?'],
    ['Ana', 'Are opt ani și îl doare capul.', 'He is eight and has a headache.'],
    ['Mihai', 'Puteți veni azi la trei?', 'Can you come at three today?'],
    ['Ana', 'Da. La ce etaj e cabinetul?', 'Yes. What floor is the office on?'],
    ['Mihai', 'La primul etaj, lângă lift.', 'On the first floor, by the lift.'],
  ], q: [
    ['Who needs an appointment?', ["Ana's son", 'Ana', 'Mihai']],
    ['When can they come?', ['Three today', 'Eight tomorrow', 'Three tomorrow']],
  ] }),

  U('Travel', 'Book a room and follow a route', `
    <h3>To or as far as</h3>
    <p>Use <b>spre</b> for direction and <b>până la</b> for the end point. <b>Până la gară</b> means “as far as the station”.</p>
    <h3>Lengths of stay</h3>
    <p><b>O noapte</b> becomes <b>două nopți</b>. In <b>pentru două nopți</b>, the preposition marks the intended length of a booking.</p>`, [
    L('Station', [
      ['peron', 'platform'],
      ['linie', 'line', 'track'],
      ['întârziere', 'delay'],
      ['dus-întors', 'round trip', 'return'],
      ['spre', 'towards'],
      ['ajung', 'I arrive', 'I reach'],
    ], [
      ['Pe ce peron așteptăm?', 'Which platform are we waiting on?'],
      ['Trenul pleacă de la linia trei.', 'The train leaves from track three.', 'The train departs from platform three.'],
      ['Avem zece minute de întârziere.', 'We are ten minutes late.', 'We have a ten minute delay.'],
      ['Un bilet dus-întors până la Brașov, vă rog.', 'A return ticket to Brașov, please.', 'A round trip ticket to Brasov, please.'],
      ['Când ajungem la Cluj?', 'When do we arrive in Cluj?', 'When will we get to Cluj?'],
    ]),
    L('Hotel', [
      ['hotel', 'hotel'],
      ['rezervare', 'reservation', 'booking'],
      ['recepție', 'reception'],
      ['cheie', 'key'],
      ['noapte', 'night'],
      ['mic dejun', 'breakfast'],
    ], [
      ['Am o rezervare pentru două nopți.', 'I have a booking for two nights.', 'I have a reservation for two nights.'],
      ['Cheia e la recepție.', 'The key is at reception.', 'The key is at the front desk.'],
      ['Unde este hotelul?', 'Where is the hotel?'],
      ['Micul dejun este inclus?', 'Is breakfast included?'],
      ['La ce oră se servește micul dejun?', 'What time is breakfast served?'],
    ]),
    L('On the road', [
      ['hartă', 'map'],
      ['drum', 'road', 'way'],
      ['călătorie', 'journey', 'trip'],
      ['pașaport', 'passport'],
      ['avion', 'plane'],
      ['durează', 'it lasts', 'it takes'],
    ], [
      ['Ai o hartă a orașului?', 'Do you have a map of the city?', 'Do you have a city map?'],
      ['Cât durează călătoria?', 'How long does the journey take?', 'How long is the trip?'],
      ['Am uitat pașaportul acasă.', 'I left my passport at home.', 'I forgot my passport at home.'],
      ['Mergem cu avionul.', 'We are going by plane.', 'We are flying.'],
      ['Drum bun!', 'Have a good trip!', 'Safe travels!', 'Have a safe journey!'],
    ]),
  ], { title: 'La recepție', lines: [
    ['Ion', 'Bună seara, am o rezervare.', 'Good evening, I have a booking.'],
    ['Mara', 'Pe ce nume?', 'Under what name?'],
    ['Ion', 'Popescu. Am cerut o cameră cu baie.', 'Popescu. I asked for a room with a bathroom.'],
    ['Mara', 'Da, la etajul trei. Aveți bagaje?', 'Yes, on the third floor. Do you have luggage?'],
    ['Ion', 'Doar o geantă. Unde e liftul?', 'Just one bag. Where is the lift?'],
    ['Mara', 'În stânga, după scări.', 'On the left, past the stairs.'],
  ], q: [
    ['Which floor is the room on?', ['Third', 'First', 'Second']],
    ['What has Ion brought?', ['One bag', 'Three suitcases', 'No luggage']],
  ] }),

  U('Work', 'Discuss jobs, schedules and tasks', `
    <h3>Occupations</h3>
    <p>Leave out the article when naming a job after <b>sunt</b>. Compare <b>sunt inginer</b> with <b>sunt un inginer bun</b>.</p>
    <h3>Obligation</h3>
    <p><b>Trebuie să</b> stays the same for everyone. The next verb changes, as in <b>trebuie să plecăm</b> (we have to leave).</p>`, [
    L('People', [
      ['serviciu', 'work (job)'],
      ['șef', 'boss'],
      ['colegă', 'colleague (female)'],
      ['inginer', 'engineer'],
      ['echipă', 'team'],
      ['firmă', 'company', 'firm'],
    ], [
      ['Tata e inginer.', 'My father is an engineer.', 'Dad is an engineer.'],
      ['Am o colegă nouă.', 'I have a new colleague.'],
      ['Lucrăm în aceeași echipă.', 'We work on the same team.', 'We work in the same team.'],
      ['Șeful e la serviciu.', 'The boss is at work.'],
      ['Lucrez la o firmă mică.', 'I work for a small company.', 'I work at a small firm.'],
    ]),
    L('Job search', [
      ['caut', 'I look for'],
      ['loc de muncă', 'job'],
      ['anunț', 'announcement', 'ad'],
      ['interviu', 'interview'],
      ['experiență', 'experience'],
      ['salariu', 'salary'],
    ], [
      ['Caut un loc de muncă.', 'I am looking for a job.', 'I am looking for work.'],
      ['Am citit anunțul.', 'I read the ad.', 'I have read the announcement.'],
      ['Mâine am un interviu.', 'I have an interview tomorrow.', '=Am un interviu mâine.'],
      ['Ai experiență în vânzări?', 'Do you have experience in sales?', 'Do you have sales experience?'],
      ['Care este salariul?', 'What is the salary?', 'How much does it pay?'],
    ]),
    L('Schedule', [
      ['încep', 'I start', 'begin'],
      ['termin', 'I finish'],
      ['pauză', 'break'],
      ['ședință', 'meeting'],
      ['trebuie', 'must', 'have to'],
      ['program', 'schedule'],
    ], [
      ['Încep la opt și termin la patru.', 'I start at eight and finish at four.'],
      ['Când luăm pauză?', 'When do we take a break?', 'When is our break?'],
      ['Trebuie să plec.', 'I have to go.', 'I must leave.'],
      ['Ședința începe la prânz.', 'The meeting starts at noon.'],
      ['Ce program ai?', 'What is your schedule?', 'What hours do you work?'],
    ]),
  ], { title: 'Prima zi', lines: [
    ['Elena', 'Bun venit în echipă!', 'Welcome to the team!'],
    ['Dan', 'Mulțumesc! Unde e biroul meu?', 'Thank you! Where is my desk?'],
    ['Elena', 'Lângă geam. Ai tot ce trebuie?', 'By the window. Do you have everything you need?'],
    ['Dan', 'Am un calculator, dar nu am scaun.', 'I have a computer but I have no chair.'],
    ['Elena', 'Ia scaunul meu. Eu plec în ședință.', 'Take my chair. I am going to a meeting.'],
    ['Dan', 'Și după ședință ce facem?', 'And what do we do after the meeting?'],
  ], q: [
    ['What is Dan missing?', ['A chair', 'A computer', 'A window']],
    ['Where is Elena going?', ['To a meeting', 'Home', 'To an interview']],
  ] }),

  U('Services', 'Use a bank, send mail and arrange repairs', `
    <h3>Saying who receives something</h3>
    <p>Put <b>îi</b> before a verb for “to him” or “to her”. In <b>îi trimit o scrisoare</b>, the recipient is already known.</p>
    <h3>When something breaks</h3>
    <p><b>S-a stricat</b> says that something broke down. For several things use <b>s-au stricat</b>.</p>`, [
    L('Bank', [
      ['bancă', 'bank', 'bench'],
      ['cont', 'account'],
      ['bani', 'money'],
      ['numerar', 'cash'],
      ['card', 'bank card'],
      ['schimb', 'I exchange', 'I change'],
    ], [
      ['Vreau să deschid un cont.', 'I want to open an account.'],
      ['Unde pot să schimb bani?', 'Where can I exchange money?', 'Where can I change money?'],
      ['Plătesc în numerar.', 'I am paying in cash.', 'I pay cash.'],
      ['Am uitat cardul la bancă.', 'I left my card at the bank.'],
      ['Câți bani ai în cont?', 'How much money do you have in your account?'],
    ]),
    L('Post', [
      ['poștă', 'post office', 'mail'],
      ['plic', 'envelope'],
      ['timbru', 'stamp'],
      ['scrisoare', 'letter (mail)'],
      ['colet', 'parcel', 'package'],
      ['trimit', 'I send'],
    ], [
      ['Merg la poștă.', 'I am going to the post office.'],
      ['Îi trimit o scrisoare.', 'I am sending her a letter.', 'I am sending him a letter.'],
      ['Am nevoie de un plic.', 'I need an envelope.'],
      ['Cât costă un timbru?', 'How much does a stamp cost?', 'How much is a stamp?'],
      ['Coletul a ajuns ieri.', 'The package arrived yesterday.', 'The parcel came yesterday.'],
    ]),
    L('Repairs', [
      ['repar', 'I fix', 'I repair'],
      ['stricat', 'broken'],
      ['ceas', 'clock', 'watch'],
      ['atelier', 'workshop'],
      ['gata', 'ready', 'done'],
      ['sun', 'I call', 'I ring'],
    ], [
      ['Ceasul s-a stricat.', 'The clock broke.', 'The watch stopped working.'],
      ['Puteți să reparați bicicleta?', 'Can you fix the bike?', 'Can you repair the bicycle?'],
      ['Când e gata?', 'When will it be ready?', 'When is it ready?'],
      ['Sun la atelier.', 'I am calling the workshop.'],
      ['Repar mașina acasă.', 'I fix the car at home.', 'I am repairing the car at home.'],
    ]),
  ], { title: 'Un plic gol', lines: [
    ['Radu', 'Vreau să trimit o scrisoare la Sibiu.', 'I want to send a letter to Sibiu.'],
    ['Ioana', 'Aveți un plic?', 'Do you have an envelope?'],
    ['Radu', 'Da, și am pus deja timbrul.', 'Yes, and I already put the stamp on.'],
    ['Ioana', 'Dar scrisoarea e încă pe masă!', 'But the letter is still on the table!'],
    ['Radu', 'Vai, am închis plicul!', 'Oh dear, I sealed the envelope!'],
    ['Ioana', 'Poftiți altul.', 'Here is another one.'],
  ], q: [
    ['Where is the letter going?', ['Sibiu', 'Cluj', 'Iași']],
    ['What is wrong?', ['The envelope is empty', 'The stamp is missing', 'The address is wrong']],
  ] }),

  U('Cooking', 'Buy ingredients and follow a recipe', `
    <h3>Quantities</h3>
    <p>Follow a unit of weight with <b>de</b>. Ask for <b>un kilogram de roșii</b> or <b>o jumătate de kilogram</b>.</p>
    <h3>Recipe instructions</h3>
    <p>Recipes often use commands like <b>taie</b> (cut) and <b>pune</b> (put). A plural or polite instruction ends in <b>-ți</b>, as in <b>puneți</b>.</p>`, [
    L('Market', [
      ['piață', 'market', 'square'],
      ['roșie', 'tomato'],
      ['ceapă', 'onion'],
      ['cartof', 'potato'],
      ['morcov', 'carrot'],
      ['kilogram', 'kilogram', 'kilo'],
    ], [
      ['Cumpăr roșii de la piață.', 'I buy tomatoes at the market.', 'I am buying tomatoes from the market.'],
      ['Două kilograme de cartofi, vă rog.', 'Two kilos of potatoes, please.'],
      ['Cât costă ceapa?', 'How much are the onions?', 'How much is the onion?'],
      ['Avem morcovi acasă?', 'Do we have carrots at home?'],
      ['Aș vrea o jumătate de kilogram.', 'I would like half a kilo.', 'I would like half a kilogram.'],
    ]),
    L('Recipe', [
      ['rețetă', 'recipe', 'prescription'],
      ['tai', 'I cut'],
      ['pun', 'I put'],
      ['sare', 'salt'],
      ['ulei', 'oil'],
      ['fierb', 'I boil'],
    ], [
      ['Ai o rețetă de supă?', 'Do you have a soup recipe?', 'Do you have a recipe for soup?'],
      ['Tai ceapa.', 'I am chopping the onion.', 'I cut the onion.'],
      ['Pun puțin ulei.', 'I add a little oil.', 'I put in a little oil.'],
      ['Fierb cartofii în apă cu sare.', 'I boil the potatoes in salted water.'],
      ['Nu pune prea multă sare!', 'Do not add too much salt!', 'Do not put in too much salt!'],
    ]),
    L('Kitchen', [
      ['oală', 'pot'],
      ['tigaie', 'frying pan', 'pan'],
      ['cuptor', 'oven'],
      ['lingură', 'spoon', 'tablespoon'],
      ['farfurie', 'plate'],
      ['gust', 'taste', 'flavour'],
    ], [
      ['Supa e în oală.', 'The soup is in the pot.'],
      ['Pune tigaia pe foc.', 'Put the pan on the heat.', 'Put the pan on the stove.'],
      ['Cartofii sunt la cuptor.', 'The potatoes are in the oven.'],
      ['Am pus o lingură de ulei.', 'I added a tablespoon of oil.'],
      ['Ce gust bun are!', 'It tastes so good!', 'How delicious!'],
    ]),
  ], { title: 'Supa bunicii', lines: [
    ['Mara', 'Ai rețeta bunicii?', "Do you have Grandma's recipe?"],
    ['Ion', 'Da, dar nu scrie câtă sare să pun.', "Yes, but it doesn't say how much salt to add."],
    ['Mara', 'Ce scrie acolo?', 'What does it say there?'],
    ['Ion', 'Sare după gust.', 'Salt to taste.'],
    ['Mara', 'Și ai gustat supa?', 'And have you tasted the soup?'],
    ['Ion', 'Încă nu. Caut o lingură.', 'Not yet. I am looking for a spoon.'],
  ], q: [
    ['Whose recipe is it?', ["Grandma's", "Mara's", "Ion's"]],
    ['What does Ion need to taste the soup?', ['A spoon', 'A pan', 'A recipe']],
  ] }),

  U('Feelings', 'Express emotions and explain why', `
    <h3>How you feel</h3>
    <p>Use <b>mi-e</b> for sensations like <b>mi-e frică</b> (I am afraid). Adjectives agree with the speaker, as in <b>sunt tristă</b>.</p>
    <h3>Two links</h3>
    <p>Give the reason after <b>pentru că</b> (because). Introduce the result with <b>de aceea</b> (that is why).</p>`, [
    L('Feelings', [
      ['bucuros', 'glad'],
      ['trist', 'sad'],
      ['supărat', 'upset'],
      ['mi-e frică', 'I am afraid'],
      ['dor', 'longing'],
      ['liniștit', 'calm', 'quiet'],
    ], [
      ['Sunt bucuros că ai venit.', 'I am glad you came.', '~Sunt bucuroasă că ai venit.'],
      ['De ce ești tristă?', 'Why are you sad?', '~De ce ești trist?'],
      ['Nu sunt supărat.', 'I am not upset.', 'I am not angry.', '~Nu sunt supărată.'],
      ['Mi-e frică de câini.', 'I am afraid of dogs.', 'I am scared of dogs.'],
      ['Mi-e dor de tine.', 'I miss you.'],
    ]),
    L('Views', [
      ['cred', 'I think', 'I believe'],
      ['părere', 'opinion'],
      ['pare', 'seems'],
      ['interesant', 'interesting'],
      ['plictisitor', 'boring'],
      ['de acord', 'in agreement'],
    ], [
      ['Ce părere ai?', 'What do you think?', 'What is your opinion?'],
      ['Cred că ai dreptate.', 'I think you are right.'],
      ['Filmul pare interesant.', 'The film seems interesting.', 'The movie looks interesting.'],
      ['Cartea e cam plictisitoare.', 'The book is rather boring.', 'The book is a bit boring.'],
      ['Sunt de acord cu tine.', 'I agree with you.'],
    ]),
    L('Reasons', [
      ['pentru că', 'because'],
      ['de aceea', 'that is why'],
      ['dar', 'but'],
      ['totuși', 'nevertheless', 'still'],
      ['motiv', 'reason'],
      ['de ce', 'why'],
    ], [
      ['Plec pentru că e târziu.', 'I am leaving because it is late.'],
      ['Plouă, de aceea rămân acasă.', 'It is raining so I am staying home.'],
      ['Sunt obosit, dar vin.', 'I am tired but I am coming.', '~Sunt obosită, dar vin.'],
      ['Totuși, pare liniștit.', 'Still, he seems calm.', 'Nevertheless he seems calm.'],
      ['Nu știu motivul.', 'I do not know the reason.', 'I do not know why.'],
    ]),
  ], { title: 'La geam', lines: [
    ['Ana', 'De ce ești așa de trist?', 'Why are you so sad?'],
    ['Ion', 'Mi-e dor de casă.', 'I miss home.'],
    ['Ana', 'Dar mâine plecăm acasă!', 'But tomorrow we are going home!'],
    ['Ion', 'Știu. Acum mi-e dor și de locul ăsta.', 'I know. Now I miss this place too.'],
    ['Ana', 'Hai să facem o fotografie.', "Let's take a picture."],
    ['Ion', 'Da, de aici, de la geam.', 'Yes, from here, at the window.'],
  ], q: [
    ['When do they leave?', ['Tomorrow', 'Today', 'Next week']],
    ['How will they remember the place?', ['With a picture', 'With a song', 'With a book']],
  ] }),

  U('Comparisons', 'Compare places and choose a favourite', `
    <h3>Building comparisons</h3>
    <p>Put <b>mai</b> before an adjective and <b>decât</b> before the other item. For equality use <b>la fel de</b> and <b>ca</b>.</p>
    <h3>The best</h3>
    <p>Match the first word to the noun, as in <b>cel mai bun</b>, <b>cea mai bună</b>, <b>cei mai buni</b> and <b>cele mai bune</b>.</p>`, [
    L('Comparing', [
      ['mai', 'more (comparison)'],
      ['decât', 'than'],
      ['la fel de', 'as (equally)'],
      ['mult', 'much', 'a lot'],
      ['rapid', 'fast'],
      ['lent', 'slow'],
    ], [
      ['Trenul e mai rapid decât autobuzul.', 'The train is faster than the bus.'],
      ['Merg mai lent acum.', 'I walk more slowly now.', 'I go slower now.'],
      ['E la fel de cald ca ieri.', 'It is as warm as yesterday.', 'It is as hot as yesterday.'],
      ['Lucrez mai puțin decât tine.', 'I work less than you.', 'I work less than you do.'],
      ['Casa e mult mai mare.', 'The house is much bigger.', 'The house is a lot larger.'],
    ]),
    L('Favourites', [
      ['cel mai', 'the most (masculine)'],
      ['bun', 'good'],
      ['rău', 'bad'],
      ['frumos', 'beautiful'],
      ['prefer', 'I prefer'],
      ['aleg', 'I choose'],
    ], [
      ['Care e cel mai bun hotel?', 'Which is the best hotel?', 'What is the best hotel?'],
      ['Asta e cea mai frumoasă stradă.', 'This is the most beautiful street.'],
      ['Vremea e mai rea azi.', 'The weather is worse today.'],
      ['Prefer trenul.', 'I prefer the train.'],
      ['Aleg camera mai mică.', 'I choose the smaller room.', 'I will take the smaller room.'],
    ]),
    L('Places', [
      ['aproape', 'near', 'almost'],
      ['departe', 'far'],
      ['zgomotos', 'noisy'],
      ['curat', 'clean'],
      ['aglomerat', 'crowded', 'busy'],
      ['sat', 'village'],
    ], [
      ['Satul e departe de oraș.', 'The village is far from the city.'],
      ['Stau aproape de gară.', 'I live near the station.', 'I am staying close to the station.'],
      ['Strada asta e prea zgomotoasă.', 'This street is too noisy.'],
      ['Aerul e mai curat aici.', 'The air is cleaner here.'],
      ['Centrul e foarte aglomerat.', 'The centre is very crowded.', 'The center is very busy.'],
    ]),
  ], { title: 'Două camere', lines: [
    ['Dan', 'Camera asta e mai mare.', 'This room is bigger.'],
    ['Ana', 'Da, dar e lângă stradă.', 'Yes, but it is next to the street.'],
    ['Dan', 'Cealaltă e mai liniștită?', 'Is the other one quieter?'],
    ['Ana', 'Da, și e la fel de curată.', 'Yes, and it is just as clean.'],
    ['Dan', 'Dar costă mai mult?', 'But does it cost more?'],
    ['Ana', 'Nu, e chiar mai ieftină!', 'No, it is actually cheaper!'],
  ], q: [
    ['Which room is likely noisier?', ['The larger one', 'The smaller one', 'Neither']],
    ['What is the same?', ['Cleanliness', 'Price', 'Size']],
  ] }),

  U('Nature', 'Spot wildlife and explore the countryside', `
    <h3>Definite plurals</h3>
    <p>Compare <b>câini</b> (dogs) and <b>câinii</b> (the dogs). In <b>păsările</b> the ending <b>-le</b> marks “the”.</p>
    <h3>Across a landscape</h3>
    <p><b>Prin</b> describes movement through a place. <b>Peste</b> can describe crossing a river or flying over it.</p>`, [
    L('Animals', [
      ['câine', 'dog'],
      ['pisică', 'cat'],
      ['pasăre', 'bird'],
      ['cal', 'horse'],
      ['urs', 'bear'],
      ['văd', 'I see'],
    ], [
      ['Văd un cal alb.', 'I see a white horse.', 'I can see a white horse.'],
      ['Câinele doarme sub masă.', 'The dog sleeps under the table.', 'The dog is sleeping under the table.'],
      ['Pisica mea e neagră.', 'My cat is black.'],
      ['Păsările cântă dimineața.', 'The birds sing in the morning.'],
      ['Ai văzut vreodată un urs?', 'Have you ever seen a bear?'],
    ]),
    L('Landscape', [
      ['râu', 'river'],
      ['lac', 'lake'],
      ['pădure', 'forest', 'woods'],
      ['deal', 'hill'],
      ['floare', 'flower'],
      ['copac', 'tree'],
    ], [
      ['Trecem prin pădure.', 'We pass through the forest.', 'We are going through the woods.'],
      ['Satul e pe deal.', 'The village is on the hill.'],
      ['Un pod trece peste râu.', 'A bridge crosses the river.'],
      ['Lângă lac sunt mulți copaci.', 'There are many trees near the lake.'],
      ['Ce flori frumoase!', 'What beautiful flowers!', 'Such lovely flowers!'],
    ]),
    L('Environment', [
      ['natură', 'nature'],
      ['aer', 'air'],
      ['gunoi', 'rubbish', 'garbage'],
      ['adun', 'I collect', 'I gather'],
      ['protejez', 'I protect'],
      ['las', 'I leave behind'],
    ], [
      ['Îmi place să stau în natură.', 'I like spending time in nature.', 'I like being outdoors.'],
      ['Avem nevoie de aer curat.', 'We need fresh air.', 'We need clean air.'],
      ['Adunăm gunoiul din parc.', 'We collect the rubbish in the park.', 'We are picking up trash in the park.'],
      ['Cum protejăm pădurea?', 'How do we protect the forest?', 'How can we protect the forest?'],
      ['Nu lăsa nimic aici!', 'Do not leave anything here!'],
    ]),
  ], { title: 'Pe mal', lines: [
    ['Mara', 'Uite un urs lângă lac!', 'Look, a bear by the lake!'],
    ['Dan', 'Unde? Eu văd doar un câine.', 'Where? I can only see a dog.'],
    ['Mara', 'Lângă copacul acela mare.', 'By that big tree.'],
    ['Dan', 'Acum îl văd. E tot un câine.', 'Now I see it. That is a dog too.'],
    ['Mara', 'Cum se cheamă?', 'What is its name?'],
    ['Dan', 'Ursu. E câinele bunicului meu.', "Ursu. It is my grandfather's dog."],
  ], q: [
    ['What does Mara think she sees?', ['A bear', 'A bird', 'A horse']],
    ['Who owns Ursu?', ["Dan's grandfather", 'Mara', "Dan's father"]],
  ] }),

  U('Technology', 'Stay in touch and read the news', `
    <h3>Short pronouns</h3>
    <p>In <b>te sun</b>, the person receiving the call comes first. With a past auxiliary, join the words with a hyphen, as in <b>te-am sunat</b>.</p>
    <h3>Online or on paper</h3>
    <p>Use <b>pe</b> with a medium, as in <b>pe internet</b>. Use <b>în</b> with a publication, as in <b>în ziar</b>.</p>`, [
    L('Phone', [
      ['telefon', 'phone'],
      ['mesaj', 'message'],
      ['număr', 'number'],
      ['răspund', 'I answer', 'I reply'],
      ['baterie', 'battery'],
      ['încarc', 'I charge', 'I upload'],
    ], [
      ['Te sun mai târziu.', 'I will call you later.', 'I will phone you later.'],
      ['Am primit un mesaj.', 'I got a message.', 'I received a message.'],
      ['Ai numărul meu de telefon?', 'Do you have my phone number?'],
      ['De ce nu răspunzi?', 'Why are you not answering?', 'Why do you not reply?'],
      ['Trebuie să încarc bateria.', 'I need to charge the battery.', 'I have to charge the battery.'],
    ]),
    L('Internet', [
      ['internet', 'internet'],
      ['parolă', 'password'],
      ['site', 'website'],
      ['calculator', 'computer'],
      ['deschid', 'I open'],
      ['pagină', 'page'],
    ], [
      ['Caut o rețetă pe internet.', 'I am looking for a recipe online.'],
      ['Am uitat parola.', 'I forgot the password.', 'I have forgotten my password.'],
      ['Site-ul nu merge.', 'The website is not working.', 'The site does not work.'],
      ['Deschid o pagină nouă.', 'I open a new page.', 'I am opening a new page.'],
      ['Calculatorul e pe birou.', 'The computer is on the desk.'],
    ]),
    L('News', [
      ['știre', 'news item'],
      ['ziar', 'newspaper'],
      ['articol', 'article'],
      ['online', 'online'],
      ['radio', 'radio'],
      ['aflu', 'I find out'],
    ], [
      ['Ascult știrile la radio.', 'I listen to the news on the radio.'],
      ['Am citit un articol în ziar.', 'I read an article in the newspaper.'],
      ['Citesc online în fiecare zi.', 'I read online every day.'],
      ['Ai aflat vestea?', 'Have you heard the news?', 'Did you hear the news?'],
      ['De unde ai aflat?', 'How did you find out?', 'Where did you hear that?'],
    ]),
  ], { title: 'Fără răspuns', lines: [
    ['Mihai', 'Te-am sunat de trei ori!', 'I called you three times!'],
    ['Ioana', 'Am fost la film.', 'I was at the cinema.'],
    ['Mihai', 'Dar ai primit mesajul meu?', 'But did you get my message?'],
    ['Ioana', 'Da, după film. Ce s-a întâmplat?', 'Yes, after the film. What happened?'],
    ['Mihai', 'Voiam să te invit la film.', 'I wanted to invite you to the cinema.'],
    ['Ioana', 'Poate mâine vedem altul împreună.', 'Maybe tomorrow we can see another one together.'],
  ], q: [
    ['Why did Mihai call?', ['To invite Ioana out', 'To borrow a phone', 'To discuss the news']],
    ['When did Ioana get the message?', ['After the film', 'Before the film', 'The next day']],
  ] }),

  U('Life stories', 'Tell someone how life has changed', `
    <h3>Background and events</h3>
    <p>Use the imperfect for habits or background, as in <b>locuiam la sat</b>. A single move takes the compound past, <b>m-am mutat</b>.</p>
    <h3>Still or no longer</h3>
    <p><b>Încă</b> means “still” in <b>încă lucrez</b>. Put <b>mai</b> after <b>nu</b> for “no longer”, as in <b>nu mai lucrez</b>.</p>`, [
    L('Childhood', [
      ['copilărie', 'childhood'],
      ['bunică', 'grandmother'],
      ['bunic', 'grandfather'],
      ['locuiam', 'I used to live'],
      ['eram', 'I was (background)'],
      ['mă jucam', 'I used to play'],
    ], [
      ['În copilărie locuiam la sat.', 'As a child I lived in the countryside.', 'I lived in a village as a child.'],
      ['Eram un copil liniștit.', 'I was a quiet child.'],
      ['Mă jucam cu sora mea.', 'I used to play with my sister.', 'I was playing with my sister.'],
      ['Bunica făcea pâine.', 'Grandma used to make bread.', 'My grandmother made bread.'],
      ['Bunicul avea doi cai.', 'My grandfather had two horses.'],
    ]),
    L('Milestones', [
      ['m-am născut', 'I was born'],
      ['an', 'year'],
      ['m-am mutat', 'I moved house', 'I moved'],
      ['liceu', 'high school'],
      ['facultate', 'university', 'faculty'],
      ['m-am căsătorit', 'I got married'],
    ], [
      ['M-am născut în România.', 'I was born in Romania.'],
      ['În ce an te-ai născut?', 'What year were you born in?', 'In what year were you born?'],
      ['M-am mutat la Sibiu.', 'I moved to Sibiu.'],
      ['După liceu am mers la facultate.', 'After high school I went to university.', 'I went to college after high school.'],
      ['M-am căsătorit acum doi ani.', 'I got married two years ago.'],
    ]),
    L('Then and now', [
      ['atunci', 'then'],
      ['încă', 'still', 'yet'],
      ['demult', 'long ago'],
      ['viață', 'life'],
      ['s-a schimbat', 'it has changed'],
      ['îmi amintesc', 'I remember'],
    ], [
      ['Pe atunci nu aveam mașină.', 'We had no car back then.', 'I did not have a car back then.'],
      ['Încă locuiesc aici.', 'I still live here.'],
      ['A fost demult.', 'It was a long time ago.', 'That was long ago.'],
      ['Viața mea s-a schimbat mult.', 'My life has changed a lot.'],
      ['Îmi amintesc prima zi de școală.', 'I remember my first day of school.', 'I remember the first day of school.'],
    ]),
  ], { title: 'Același copac', lines: [
    ['Elena', 'Îți amintești curtea școlii?', 'Do you remember the schoolyard?'],
    ['Ion', 'Da, ne jucam sub un măr.', 'Yes, we used to play under an apple tree.'],
    ['Elena', 'Am fost acolo ieri.', 'I went there yesterday.'],
    ['Ion', 'Mai e mărul în curte?', 'Is the apple tree still in the yard?'],
    ['Elena', 'Da, iar acum se joacă nepoții noștri sub el.', 'Yes, and now our grandchildren play under it.'],
    ['Ion', 'Parcă a fost ieri!', 'It feels like yesterday!'],
  ], q: [
    ['Where did they play?', ['Under an apple tree', 'In the classroom', 'By a river']],
    ['What has changed?', ['The children playing there', 'The type of tree', 'The location of the yard']],
  ] }),
);

Object.assign(C.gloss, {
  'doare': 'hurts', 'capul': 'the head', 'ochii': 'the eyes', 'mâna': 'the hand',
  'spatele': 'the back', 'farmacia': 'the pharmacy', 'foarte': 'very', 'odihnesc': 'rest',
  'facem': 'we do/make', 'culc': 'go to bed', 'așteptăm': 'we wait', 'pleacă': 'leaves',
  'linia': 'the line', 'avem': 'we have', 'brașov': 'Brașov (city)', 'când': 'when',
  'ajungem': 'we arrive', 'pentru': 'for', 'nopți': 'nights', 'cheia': 'the key',
  'hotelul': 'the hotel', 'micul': 'the small', 'dejun': 'breakfast (mic dejun)', 'inclus': 'included',
  'se': 'oneself/is', 'servește': 'serves', 'a': 'has/past marker', 'orașului': 'of the city',
  'călătoria': 'the journey', 'uitat': 'forgotten', 'pașaportul': 'the passport', 'avionul': 'the plane',
  'lucrăm': 'we work', 'aceeași': 'the same', 'șeful': 'the boss', 'muncă': 'work',
  'citit': 'read', 'anunțul': 'the advertisement', 'care': 'which/who', 'salariul': 'the salary',
  'luăm': 'we take', 'ședința': 'the meeting', 'îi': 'to him/her/them', 'nevoie': 'need',
  'coletul': 'the parcel', 'ajuns': 'arrived', 's-a': 'reflexive past', 'puteți': 'you can',
  'reparați': 'you repair', 'roșii': 'tomatoes/red', 'kilograme': 'kilograms', 'cartofi': 'potatoes',
  'ceapa': 'the onion', 'morcovi': 'carrots', 'cartofii': 'the potatoes', 'pune': 'put',
  'prea': 'too', 'multă': 'much', 'supa': 'the soup', 'tigaia': 'the pan',
  'foc': 'fire/heat', 'pus': 'put', 'că': 'that/because', 'tristă': 'sad',
  'frică': 'fear', 'câini': 'dogs', 'tine': 'you', 'filmul': 'the film',
  'cam': 'rather', 'plictisitoare': 'boring', 'târziu': 'late', 'aceea': 'that (de aceea = therefore)',
  'știu': 'I know', 'motivul': 'the reason', 'fel': 'kind/way', 'ca': 'as/like',
  'casa': 'the house', 'cel': 'the/that one', 'asta': 'this', 'cea': 'the/that one',
  'frumoasă': 'beautiful', 'rea': 'worse/bad', 'camera': 'the room', 'satul': 'the village',
  'stau': 'I stay/live', 'strada': 'the street', 'zgomotoasă': 'noisy', 'aerul': 'the air',
  'centrul': 'the centre', 'câinele': 'the dog', 'doarme': 'sleeps', 'sub': 'under',
  'pisica': 'the cat', 'neagră': 'black', 'păsările': 'the birds', 'cântă': 'sing(s)',
  'vreodată': 'ever', 'trecem': 'we pass', 'prin': 'through', 'pod': 'bridge',
  'trece': 'crosses/passes', 'mulți': 'many', 'copaci': 'trees', 'flori': 'flowers',
  'frumoase': 'beautiful', 'adunăm': 'we collect', 'gunoiul': 'the rubbish', 'protejăm': 'we protect',
  'pădurea': 'the forest', 'lăsa': 'leave', 'nimic': 'nothing', 'primit': 'received',
  'numărul': 'the number', 'răspunzi': 'you answer', 'bateria': 'the battery', 'parola': 'the password',
  'site-ul': 'the website', 'calculatorul': 'the computer', 'știrile': 'the news',
  'zi': 'day', 'aflat': 'found out', 'vestea': 'the news', 'jucam': 'used to play',
  'bunica': 'grandmother', 'făcea': 'used to make', 'bunicul': 'grandfather', 'avea': 'had',
  'cai': 'horses', 'm-am': 'I (reflexive past)', 'născut': 'born', 'te-ai': 'you (reflexive past)',
  'mutat': 'moved', 'sibiu': 'Sibiu (city)', 'după': 'after', 'căsătorit': 'married',
  'aveam': 'I/we had', 'locuiesc': 'I live', 'viața': 'the life', 'schimbat': 'changed',
  'amintesc': 'remember', 'prima': 'first',
});
})();
