// OpenFluent: Macedonian course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as mk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.mk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts me: ме боли</h3>
    <p>The person who hurts is <b>ме</b> (me), <b>те</b> (you), <b>го</b> (him), <b>ја</b> (her): <b>Ме боли глава.</b> = I have a headache. With more than one thing: <b>Ме болат нозете.</b></p>
    <h3>Odd plurals</h3>
    <p>Parts of the body have old plurals: <b>рака → раце</b>, <b>нога → нозе</b>, <b>око → очи</b>, <b>уво → уши</b>.</p>
    <h3>You should: треба да</h3>
    <p><b>Треба да</b> + verb = should, need to. <b>треба</b> does not change: <b>Треба да одиш на лекар.</b> = You should go to the doctor. <b>Ми треба лек.</b> = I need medicine.</p>`, [
    L('The body', [
      ['глава', 'head'],
      ['рака', 'hand / arm', 'hand', 'arm'],
      ['нога', 'leg / foot', 'leg', 'foot'],
      ['око', 'eye'],
      ['стомак', 'stomach', 'tummy', 'belly'],
      ['грб', 'back (of the body)', 'back'],
    ], [
      ['Ме боли глава.', 'I have a headache.', 'My head hurts.', 'My head aches.'],
      ['Ме болат нозете.', 'My legs hurt.', 'My feet hurt.', 'My legs ache.', 'My feet ache.'],
      ['Таа има сини очи.', 'She has blue eyes.'],
      ['Ми се студени рацете.', 'My hands are cold.'],
      ['Не можам да спијам, ме боли грбот.', 'I cannot sleep, my back hurts.', 'I cannot sleep because my back hurts.', 'I cannot sleep, my back aches.'],
      ['Детето има болки во стомакот.', 'The child has stomach pains.', 'The child has a stomach ache.', 'The child has pains in the stomach.'],
    ]),
    L('At the doctor', [
      ['болен', 'ill / sick', 'ill', 'sick'],
      ['температура', 'temperature / fever', 'temperature', 'fever'],
      ['лек', 'medicine / drug', 'medicine', 'medication', 'drug'],
      ['рецепт', 'prescription / recipe', 'prescription', 'recipe'],
      ['преглед', 'check-up / examination', 'check-up', 'examination', 'appointment'],
      ['кашла', 'to cough', 'cough'],
    ], [
      ['Болен сум од вчера.', 'I have been ill since yesterday.', 'I have been sick since yesterday.', '~Болна сум од вчера.'],
      ['Имате ли температура?', 'Do you have a temperature?', 'Do you have a fever?', 'Have you got a temperature?', '~Имаш ли температура?'],
      ['Земете го лекот три пати дневно.', 'Take the medicine three times a day.', 'Take the medicine three times daily.'],
      ['Ви треба рецепт за овој лек.', 'You need a prescription for this medicine.'],
      ['Утре имам преглед кај лекар.', "Tomorrow I have a check-up at the doctor's.", 'I have a check-up at the doctor tomorrow.', "I have a doctor's appointment tomorrow.", 'Tomorrow I have an appointment with the doctor.'],
      ['Многу кашлам ноќе.', 'I cough a lot at night.'],
    ]),
    L('Staying healthy', [
      ['здрав', 'healthy'],
      ['спорт', 'sport', 'sports'],
      ['вежба', 'to exercise / to practise', 'to exercise', 'to practise', 'exercise', 'practise'],
      ['овошје', 'fruit'],
      ['зеленчук', 'vegetables', 'vegetable'],
      ['одмора', 'to rest', 'rest'],
    ], [
      ['Јадам многу овошје и зеленчук.', 'I eat a lot of fruit and vegetables.', 'I eat lots of fruit and vegetables.'],
      ['Секое утро вежбам половина час.', 'Every morning I exercise for half an hour.', 'I exercise for half an hour every morning.'],
      ['Таа е здрава и силна.', 'She is healthy and strong.'],
      ['Треба да се одмораш повеќе.', 'You need to rest more.', 'You should rest more.'],
      ['Кој спорт го сакаш?', 'Which sport do you like?', 'What sport do you like?'],
    ]),
  ], { title: 'Кај лекар', lines: [
    ['Лекарка', 'Повелете, седнете. Што ве боли?', 'Come in, sit down. What is hurting you?'],
    ['Бојан', 'Ме боли глава и многу кашлам.', 'I have a headache and I am coughing a lot.'],
    ['Лекарка', 'Имате ли температура?', 'Do you have a temperature?'],
    ['Бојан', 'Да, од вчера имам триесет и осум.', 'Yes, since yesterday it has been thirty-eight.'],
    ['Лекарка', 'Имате грип. Еве рецепт за лек.', 'You have the flu. Here is a prescription for medicine.'],
    ['Бојан', 'Можам ли да одам на работа?', 'Can I go to work?'],
    ['Лекарка', 'Не, три дена треба да се одморате дома.', 'No, you need to rest at home for three days.'],
  ], q: [['What is wrong with Bojan?', ['He has the flu', 'He broke his leg', 'He has a stomach ache']], ['How long must he stay at home?', ['Three days', 'One week', 'One day']], ['Since when has he had a temperature?', ['Since yesterday', 'Since this morning', 'For a week']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>When does it leave?</h3>
    <p><b>Во колку часот заминува возот?</b> = What time does the train leave? Timetables use the present for the future: <b>Автобусот пристигнува во пет.</b></p>
    <h3>Past events: the aorist</h3>
    <p>For a finished event use forms like <b>чекавме</b> (we waited), <b>стигнавме</b> (we arrived). The endings are <b>-в, -, -, -вме, -вте, -а</b>: <b>стигнав, стигна, стигна, стигнавме, стигнавте, стигнаа</b>.</p>
    <h3>Don't!</h3>
    <p>“Don't” is <b>не</b> + an imperfective command: <b>Не заборавај!</b> (Don't forget!) <b>Не доцни!</b> (Don't be late!)</p>`, [
    L('At the station', [
      ['билет', 'ticket'],
      ['перон', 'platform'],
      ['заминува', 'to leave / to depart', 'to leave', 'to depart', 'leave', 'depart'],
      ['пристигнува', 'to arrive', 'arrive'],
      ['доцни', 'to be late', 'be late'],
      ['повратен', 'return (ticket)', 'return', 'round-trip'],
    ], [
      ['Еден билет за Битола, молам.', 'One ticket to Bitola, please.', 'A ticket to Bitola, please.', 'One ticket for Bitola, please.', 'A ticket for Bitola, please.'],
      ['Повратен или во еден правец?', 'Return or one way?', 'Return or one-way?', 'Round trip or one way?'],
      ['Возот заминува од перонот два.', 'The train leaves from platform two.', 'The train departs from platform two.'],
      ['Кога пристигнува автобусот?', 'When does the bus arrive?', 'When is the bus arriving?'],
      ['Возот доцни дваесет минути.', 'The train is twenty minutes late.', 'The train is running twenty minutes late.'],
    ]),
    L('At the hotel', [
      ['хотел', 'hotel'],
      ['клуч', 'key'],
      ['резервација', 'reservation / booking', 'reservation', 'booking'],
      ['рецепција', 'reception', 'front desk'],
      ['слободен', 'free / vacant', 'free', 'vacant', 'available'],
      ['ноќ', 'night'],
    ], [
      ['Имам резервација за две ноќи.', 'I have a reservation for two nights.', 'I have a booking for two nights.'],
      ['Имате ли слободна соба?', 'Do you have a free room?', 'Do you have a room available?', 'Do you have a vacant room?', 'Have you got a free room?'],
      ['Клучот е на рецепција.', 'The key is at reception.', 'The key is at the reception desk.', 'The key is at the front desk.'],
      ['Хотелот е блиску до плажата.', 'The hotel is close to the beach.', 'The hotel is near the beach.'],
      ['Колку чини една ноќ?', 'How much is one night?', 'How much does one night cost?', 'How much is it per night?'],
      ['Појадокот е од седум до десет.', 'Breakfast is from seven to ten.'],
    ]),
    L('Planning a trip', [
      ['пасош', 'passport'],
      ['мапа', 'map'],
      ['аеродром', 'airport'],
      ['авион', 'plane', 'aeroplane', 'airplane'],
      ['граница', 'border'],
      ['багаж', 'luggage', 'baggage'],
    ], [
      ['Не го заборавај пасошот!', 'Do not forget the passport!', 'Do not forget your passport!'],
      ['Ќе патуваме со авион.', 'We will travel by plane.', 'We are going to travel by plane.', 'We are travelling by plane.'],
      ['Аеродромот е далеку од градот.', 'The airport is far from the city.', 'The airport is far from town.', 'The airport is a long way from the city.'],
      ['На границата чекавме два часа.', 'We waited two hours at the border.', 'We waited for two hours at the border.', 'At the border we waited for two hours.', 'At the border we waited two hours.'],
      ['Имаш ли мапа на градот?', 'Do you have a map of the city?', 'Have you got a map of the city?', 'Do you have a city map?'],
      ['Багажот ми е многу тежок.', 'My luggage is very heavy.'],
    ]),
  ], { title: 'На автобуската станица', lines: [
    ['Сара', 'Добар ден. Еден билет за Охрид, молам.', 'Good afternoon. One ticket to Ohrid, please.'],
    ['Шалтерка', 'Повратен или во еден правец?', 'Return or one way?'],
    ['Сара', 'Повратен. Кога заминува автобусот?', 'Return. When does the bus leave?'],
    ['Шалтерка', 'Во десет и пол, од перонот пет.', 'At half past ten, from platform five.'],
    ['Сара', 'А кога пристигнува во Охрид?', 'And when does it arrive in Ohrid?'],
    ['Шалтерка', 'Околу два часот, ако не доцни.', "Around two o'clock, if it is not late."],
    ['Сара', 'Одлично. Колку чини билетот?', 'Great. How much is the ticket?'],
    ['Шалтерка', 'Илјада и двесте денари.', 'One thousand two hundred denars.'],
  ], q: [['Where is Sarah going?', ['To Ohrid', 'To Bitola', 'To Skopje']], ['Which platform does the bus leave from?', ['Platform five', 'Platform two', 'Platform ten']], ['What kind of ticket does she buy?', ['A return ticket', 'A one-way ticket', 'A train ticket']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Must: мора да</h3>
    <p><b>Морам да работам.</b> = I have to work. <b>мора</b> also works on its own, unchanged: <b>Мора да одиш.</b> = You must go.</p>
    <h3>Jobs for men and women</h3>
    <p>Many jobs have a feminine form: <b>наставник → наставничка</b>, <b>новинар → новинарка</b>, <b>колега → колешка</b>, <b>студент → студентка</b>.</p>
    <h3>Been doing it for…</h3>
    <p>Macedonian uses the present: <b>Работам тука веќе две години.</b> = I have been working here for two years.</p>`, [
    L('At work', [
      ['колега', 'colleague (man)', 'colleague', 'co-worker'],
      ['шеф', 'boss'],
      ['состанок', 'meeting'],
      ['компјутер', 'computer'],
      ['задача', 'task / assignment', 'task', 'assignment', 'job'],
      ['фирма', 'company / firm', 'company', 'firm'],
    ], [
      ['Мојот шеф е многу строг.', 'My boss is very strict.'],
      ['Состанокот почнува во девет.', 'The meeting starts at nine.', 'The meeting begins at nine.'],
      ['Работам во мала фирма.', 'I work in a small company.', 'I work at a small company.', 'I work for a small company.', 'I work for a small firm.'],
      ['Компјутерот повторно не работи.', 'The computer is not working again.', 'The computer does not work again.', 'The computer is broken again.'],
      ['Колегите ми се многу пријатни.', 'My colleagues are very pleasant.', 'My colleagues are very nice.', 'My co-workers are very nice.'],
      ['Денес имам многу задачи.', 'I have a lot of tasks today.', 'I have many tasks today.', 'Today I have a lot of tasks.', 'I have lots of tasks today.'],
    ]),
    L('Finding a job', [
      ['оглас', 'advert / ad', 'advert', 'ad', 'advertisement'],
      ['плата', 'salary / pay', 'salary', 'pay', 'wage'],
      ['интервју', 'interview'],
      ['искуство', 'experience'],
      ['бара', 'to look for / to ask for', 'to look for', 'to ask for', 'look for', 'search'],
      ['вработен', 'employed'],
    ], [
      ['Барам работа во Скопје.', 'I am looking for work in Skopje.', 'I am looking for a job in Skopje.'],
      ['Видов оглас на интернет.', 'I saw an advert online.', 'I saw an ad online.', 'I saw an ad on the internet.', 'I saw an advertisement online.', 'I saw an advert on the internet.'],
      ['Утре имам интервју за работа.', 'Tomorrow I have a job interview.', 'I have a job interview tomorrow.'],
      ['Немам многу искуство.', 'I do not have much experience.', 'I have little experience.', 'I do not have a lot of experience.'],
      ['Платата е добра.', 'The salary is good.', 'The pay is good.'],
      ['Сестра ми е вработена во банка.', 'My sister is employed at a bank.', 'My sister works at a bank.', 'My sister works in a bank.', 'My sister is employed in a bank.'],
    ]),
    L('A working day', [
      ['почнува', 'to start / to begin', 'to start', 'to begin', 'start', 'begin'],
      ['завршува', 'to finish / to end', 'to finish', 'to end', 'finish', 'end'],
      ['пауза', 'break / pause', 'break', 'pause'],
      ['прекувремено', 'overtime'],
      ['зафатен', 'busy'],
      ['мора', 'must / to have to', 'must', 'to have to', 'have to'],
    ], [
      ['Работата почнува во осум часот.', "Work starts at eight o'clock.", 'Work starts at eight.', 'Work begins at eight.'],
      ['Завршувам во четири.', 'I finish at four.', "I finish at four o'clock."],
      ['Имаме пауза од пола час.', 'We have a half-hour break.', 'We have a break of half an hour.', 'We have a thirty-minute break.'],
      ['Денес морам да работам прекувремено.', 'Today I have to work overtime.', 'I have to work overtime today.', 'I must work overtime today.'],
      ['Многу сум зафатен оваа недела.', 'I am very busy this week.', '~Многу сум зафатена оваа недела.'],
    ]),
  ], { title: 'Интервју', lines: [
    ['Директорка', 'Добар ден. Седнете, ве молам.', 'Good afternoon. Please sit down.'],
    ['Петар', 'Благодарам. Го видов вашиот оглас на интернет.', 'Thank you. I saw your advert online.'],
    ['Директорка', 'Имате ли искуство со компјутери?', 'Do you have experience with computers?'],
    ['Петар', 'Да, три години работев во една фирма во Битола.', 'Yes, I worked at a company in Bitola for three years.'],
    ['Директорка', 'Работата почнува во осум и завршува во четири.', 'The work starts at eight and finishes at four.'],
    ['Петар', 'А колкава е платата?', 'And how much is the salary?'],
    ['Директорка', 'За тоа ќе зборуваме следната недела.', 'We will talk about that next week.'],
  ], q: [['Where did Petar see the advert?', ['Online', 'In a newspaper', 'At the bank']], ['How long did he work in Bitola?', ['Three years', 'Two years', 'Four years']], ['When will they talk about the salary?', ['Next week', 'Tomorrow', 'Today']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Doing it once: perfective verbs</h3>
    <p>Most verbs come in pairs. The perfective is for one complete act and usually follows <b>да</b> or <b>ќе</b>: <b>праќа → прати</b> (send), <b>подига → подигне</b> (withdraw), <b>поправа → поправи</b> (fix). <b>Сакам да пратам пакет.</b></p>
    <h3>Can you…?</h3>
    <p><b>Можете ли да…?</b> is polite: <b>Можете ли да го поправите?</b> = Can you fix it?</p>
    <h3>I need</h3>
    <p><b>Ми треба</b> + one thing, <b>ми требаат</b> + more than one: <b>Ми треба марка. Ми требаат две марки.</b></p>`, [
    L('At the bank', [
      ['банкомат', 'cash machine / ATM', 'cash machine', 'ATM', 'cash point'],
      ['подига', 'to withdraw / to lift', 'to withdraw', 'to lift', 'withdraw'],
      ['штеди', 'to save (money)', 'to save', 'save'],
      ['кредит', 'loan / credit', 'loan', 'credit'],
      ['курс', 'exchange rate / course', 'exchange rate', 'course', 'rate'],
      ['менувачница', 'exchange office', 'bureau de change', 'currency exchange'],
    ], [
      ['Каде има банкомат?', 'Where is there a cash machine?', 'Where is there an ATM?', 'Where can I find an ATM?', 'Where is a cash machine?'],
      ['Сакам да подигнам пари.', 'I want to withdraw money.', 'I would like to withdraw money.', 'I want to take out money.', 'I would like to take out some money.'],
      ['Штедиме за нов стан.', 'We are saving for a new flat.', 'We are saving for a new apartment.', 'We save for a new flat.'],
      ['Земавме кредит од банката.', 'We took out a loan from the bank.', 'We took a loan from the bank.', 'We got a loan from the bank.'],
      ['Колку е курсот на еврото денес?', 'What is the euro exchange rate today?', 'What is the exchange rate of the euro today?', 'How much is the euro today?'],
      ['Менувачницата е до поштата.', 'The exchange office is next to the post office.', 'The bureau de change is next to the post office.'],
    ]),
    L('At the post office', [
      ['пошта', 'post office / post', 'post office', 'post', 'mail'],
      ['пакет', 'parcel / package', 'parcel', 'package'],
      ['марка', 'stamp'],
      ['плик', 'envelope'],
      ['адреса', 'address'],
      ['праќа', 'to send', 'send'],
    ], [
      ['Сакам да пратам пакет во Англија.', 'I want to send a parcel to England.', 'I would like to send a parcel to England.', 'I would like to send a package to England.', 'I want to send a package to England.'],
      ['Колку марки ми требаат?', 'How many stamps do I need?'],
      ['Напиши ја адресата на пликот.', 'Write the address on the envelope.'],
      ['Поштата работи до пет часот.', "The post office is open until five o'clock.", 'The post office is open until five.', 'The post office works until five.'],
      ['Секој месец им праќам пари на родителите.', 'Every month I send money to my parents.', 'I send my parents money every month.', 'I send money to my parents every month.'],
    ]),
    L('Repairs', [
      ['поправа', 'to repair / to fix', 'to repair', 'to fix', 'repair', 'fix'],
      ['скршен', 'broken'],
      ['мајстор', 'repairman / craftsman', 'repairman', 'handyman', 'craftsman', 'workman'],
      ['чешма', 'tap / fountain', 'tap', 'faucet', 'fountain'],
      ['струја', 'electricity / power', 'electricity', 'power'],
      ['светло', 'light'],
    ], [
      ['Чешмата во кујната е скршена.', 'The tap in the kitchen is broken.', 'The kitchen tap is broken.', 'The faucet in the kitchen is broken.', 'The kitchen faucet is broken.'],
      ['Мајсторот ќе дојде утре.', 'The repairman will come tomorrow.', 'The repairman is coming tomorrow.', 'The handyman will come tomorrow.', 'The handyman is coming tomorrow.'],
      ['Можете ли да го поправите мојот телефон?', 'Can you fix my phone?', 'Can you repair my phone?', 'Could you fix my phone?', 'Could you repair my phone?'],
      ['Нема струја од утрово.', 'There has been no electricity since this morning.', 'There has been no power since this morning.', 'The power has been out since this morning.'],
      ['Светлото во бањата не работи.', 'The light in the bathroom does not work.', 'The light in the bathroom is not working.', 'The bathroom light does not work.', 'The bathroom light is not working.'],
    ]),
  ], { title: 'Скршената чешма', lines: [
    ['Ивана', 'Ало, мајстор Трајче? Чешмата во кујната ми е скршена.', 'Hello, Trajche? The tap in my kitchen is broken.'],
    ['Мајстор', 'Тече ли вода?', 'Is water running?'],
    ['Ивана', 'Да, цела ноќ тече. Кујната е полна со вода!', 'Yes, it has been running all night. The kitchen is full of water!'],
    ['Мајстор', 'Затворете ја водата. Ќе дојдам за еден час.', 'Turn off the water. I will come in an hour.'],
    ['Ивана', 'Колку ќе чини поправката?', 'How much will the repair cost?'],
    ['Мајстор', 'Не знам. Прво да ја видам.', 'I do not know. Let me see it first.'],
    ['Ивана', 'Добро, ве чекам.', 'All right, I am waiting for you.'],
  ], q: [['What is broken?', ['The kitchen tap', 'The bathroom light', 'The phone']], ['When will the repairman come?', ['In an hour', 'Tomorrow', 'Next week']], ['What should Ivana do first?', ['Turn off the water', 'Call the police', 'Pay the bill']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Instructions</h3>
    <p>Recipes use the command form. To one person: <b>стави, исечи, измешај</b>. To several or politely: <b>ставете, исечете, измешајте</b>.</p>
    <h3>Some, a little</h3>
    <p>No word is needed for “some”: <b>Купи леб.</b> = Buy some bread. <b>малку</b> = a little, <b>многу</b> = a lot: <b>малку сол, многу шеќер</b>.</p>
    <h3>“The” and the object</h3>
    <p>A definite object is repeated with a short pronoun: <b>Кафето го пијам без шеќер.</b> = I drink (it) my coffee without sugar. <b>го</b> for masculine and neuter, <b>ја</b> for feminine, <b>ги</b> for plural.</p>`, [
    L('At the market', [
      ['домат', 'tomato'],
      ['компир', 'potato'],
      ['кромид', 'onion', 'onions'],
      ['јаболко', 'apple'],
      ['килограм', 'kilo / kilogram', 'kilo', 'kilogram'],
      ['свеж', 'fresh'],
    ], [
      ['Еден килограм домати, молам.', 'One kilo of tomatoes, please.', 'A kilo of tomatoes, please.', 'One kilogram of tomatoes, please.', 'A kilogram of tomatoes, please.'],
      ['Овие компири се домашни.', 'These potatoes are home-grown.', 'These potatoes are homegrown.', 'These potatoes are local.'],
      ['Ми треба кромид за супата.', 'I need an onion for the soup.', 'I need onions for the soup.', 'I need onion for the soup.'],
      ['Јаболката се многу свежи.', 'The apples are very fresh.'],
      ['Колку чини едно јаболко?', 'How much is one apple?', 'How much does one apple cost?', 'How much is an apple?'],
    ]),
    L('A recipe', [
      ['сол', 'salt'],
      ['шеќер', 'sugar'],
      ['масло', 'oil'],
      ['брашно', 'flour'],
      ['јајце', 'egg'],
      ['путер', 'butter'],
    ], [
      ['Стави малку сол и масло.', 'Add a little salt and oil.', 'Put in a little salt and oil.', 'Put a little salt and oil in.'],
      ['Кафето го пијам без шеќер.', 'I drink my coffee without sugar.', 'I drink coffee without sugar.', 'I take my coffee without sugar.'],
      ['За колачот ти требаат брашно, јајца и путер.', 'For the cake you need flour, eggs and butter.', 'You need flour, eggs and butter for the cake.'],
      ['Скршете едно јајце во чинијата.', 'Break an egg into the bowl.', 'Crack an egg into the bowl.', 'Break one egg into the bowl.', 'Break an egg into the plate.'],
      ['Супата е малку солена.', 'The soup is a little salty.', 'The soup is a bit salty.', 'The soup is slightly salty.'],
    ]),
    L('In the kitchen', [
      ['тенџере', 'pot / saucepan', 'pot', 'saucepan'],
      ['тава', 'frying pan / pan', 'frying pan', 'pan'],
      ['нож', 'knife'],
      ['лажица', 'spoon'],
      ['вилушка', 'fork'],
      ['чинија', 'plate / bowl', 'plate', 'bowl', 'dish'],
    ], [
      ['Стави го тенџерето на шпоретот.', 'Put the pot on the stove.', 'Put the pot on the cooker.', 'Put the saucepan on the stove.'],
      ['Тавата е многу жешка.', 'The pan is very hot.', 'The frying pan is very hot.'],
      ['Ми треба остар нож.', 'I need a sharp knife.'],
      ['Супата се јаде со лажица.', 'Soup is eaten with a spoon.', 'You eat soup with a spoon.'],
      ['Донеси ми една вилушка, те молам.', 'Bring me a fork, please.', 'Please bring me a fork.'],
      ['Чиниите се во креденецот.', 'The plates are in the cupboard.', 'The dishes are in the cupboard.', 'The plates are in the cabinet.'],
    ]),
  ], { title: 'Тавче гравче', lines: [
    ['Дедо', 'Денес ќе готвиме тавче гравче.', 'Today we will cook tavche gravche.'],
    ['Внука', 'Што ни треба?', 'What do we need?'],
    ['Дедо', 'Грав, кромид, масло, сол и малку црвен пипер.', 'Beans, onion, oil, salt and a little red pepper.'],
    ['Внука', 'Колку кромид?', 'How much onion?'],
    ['Дедо', 'Два големи кромида. Исечи ги ситно.', 'Two big onions. Chop them finely.'],
    ['Внука', 'А потоа?', 'And then?'],
    ['Дедо', 'Сѐ ставаме во тавче и го печеме во рерна еден час.', 'We put everything in a clay dish and bake it in the oven for an hour.'],
    ['Внука', 'Еден час? Јас сум гладна сега!', 'An hour? I am hungry now!'],
  ], q: [['What are they cooking?', ['Tavche gravche', 'Fish soup', 'Shopska salad']], ['How many onions do they need?', ['Two', 'One', 'Three']], ['How long does it bake?', ['An hour', 'Ten minutes', 'Three hours']]] }),
);

C.units.push(
  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>Happy, sad</h3>
    <p>Feelings are adjectives and show who feels them: <b>Среќен сум</b> (a man), <b>Среќна сум</b> (a woman), <b>Среќни сме</b> (we). Some feelings use <b>ми е</b>: <b>Ми е жал.</b> = I am sorry. <b>Ми е досадно.</b> = I am bored.</p>
    <h3>I think that</h3>
    <p><b>Мислам дека…</b> = I think that… <b>дека</b> introduces what you think or say: <b>Таа вели дека е уморна.</b></p>
    <h3>Because</h3>
    <p><b>затоа што</b> and <b>бидејќи</b> = because; <b>поради</b> + a noun = because of; <b>затоа</b> = that is why, so.</p>`, [
    L('Emotions', [
      ['среќен', 'happy'],
      ['тажен', 'sad'],
      ['лут', 'angry / hot (spicy)', 'angry', 'cross', 'mad', 'spicy'],
      ['уморен', 'tired'],
      ['исплашен', 'scared / frightened', 'scared', 'frightened', 'afraid'],
      ['загрижен', 'worried'],
    ], [
      ['Многу сум среќен денес.', 'I am very happy today.', '~Многу сум среќна денес.'],
      ['Зошто си тажна?', 'Why are you sad?', '~Зошто си тажен?'],
      ['Шефот е лут на мене.', 'The boss is angry with me.', 'The boss is angry at me.', 'The boss is mad at me.'],
      ['Уморни сме по патувањето.', 'We are tired after the trip.', 'We are tired after the journey.'],
      ['Детето е исплашено од кучето.', 'The child is scared of the dog.', 'The child is frightened of the dog.', 'The child is afraid of the dog.'],
      ['Мајка ми е загрижена за мене.', 'My mother is worried about me.', 'My mum is worried about me.'],
    ]),
    L('Opinions', [
      ['мисли', 'to think', 'think'],
      ['мислење', 'opinion'],
      ['се согласува', 'to agree', 'agree'],
      ['точно', 'exactly / true / right', 'exactly', 'true', 'right', 'correct'],
      ['сигурен', 'sure / certain', 'sure', 'certain'],
      ['важно', 'important (it is important)', 'important'],
    ], [
      ['Мислам дека имаш право.', 'I think you are right.', 'I think that you are right.'],
      ['Што мислиш за филмот?', 'What do you think about the film?', 'What do you think of the film?', 'What do you think of the movie?', 'What do you think about the movie?'],
      ['Се согласувам со тебе.', 'I agree with you.'],
      ['Не сум сигурен.', 'I am not sure.', '~Не сум сигурна.'],
      ['Тоа е многу важно за мене.', 'That is very important to me.', 'That is very important for me.', 'It is very important to me.'],
      ['Моето мислење е поинакво.', 'My opinion is different.'],
    ]),
    L('Reasons', [
      ['зошто', 'why'],
      ['затоа што', 'because'],
      ['поради', 'because of', 'due to'],
      ['причина', 'reason'],
      ['бидејќи', 'since / as (because)', 'since', 'as'],
      ['затоа', 'that is why / so', 'that is why', 'so', 'therefore'],
    ], [
      ['Зошто не дојде?', 'Why did you not come?', 'Why did he not come?', 'Why did she not come?'],
      ['Не дојдов затоа што бев болен.', 'I did not come because I was ill.', 'I did not come because I was sick.', '~Не дојдов затоа што бев болна.'],
      ['Летот доцни поради снегот.', 'The flight is late because of the snow.', 'The flight is delayed because of the snow.'],
      ['Која е причината?', 'What is the reason?'],
      ['Бидејќи врне, ќе останеме дома.', 'Since it is raining, we will stay at home.', 'Since it is raining, we will stay home.', 'As it is raining, we will stay at home.', 'As it is raining, we will stay home.', 'Because it is raining, we will stay at home.', 'Because it is raining, we will stay home.'],
      ['Уморен сум, затоа одам да спијам.', 'I am tired, so I am going to sleep.', 'I am tired, so I am going to bed.', 'I am tired, that is why I am going to sleep.', '~Уморна сум, затоа одам да спијам.'],
    ]),
  ], { title: 'Лош ден', lines: [
    ['Маја', 'Што ти е? Изгледаш тажно.', 'What is wrong with you? You look sad.'],
    ['Дарко', 'Уморен сум и лут.', 'I am tired and angry.'],
    ['Маја', 'Зошто? Што се случи?', 'Why? What happened?'],
    ['Дарко', 'Шефот рече дека мојот проект не е добар.', 'The boss said that my project is not good.'],
    ['Маја', 'Мислам дека не е во право. Твојот проект е одличен.', 'I think he is wrong. Your project is excellent.'],
    ['Дарко', 'Благодарам. Ти секогаш ме разбираш.', 'Thank you. You always understand me.'],
    ['Маја', 'Ајде да одиме на кафе. Јас частам!', "Let's go for a coffee. It is my treat!"],
    ['Дарко', 'Добро. Веќе сум помалку тажен.', 'All right. I am already a little less sad.'],
  ], q: [['Why is Darko angry?', ['His boss did not like his project', 'He lost his job', 'He is ill']], ['What does Maja think of the project?', ['It is excellent', 'It is not good', 'It is too long']], ['What does Maja suggest?', ['Going for a coffee', 'Going home', 'Talking to the boss']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>Bigger, biggest</h3>
    <p>Put <b>по-</b> in front for “more” and <b>нај-</b> for “most”: <b>голем → поголем → најголем</b>. It works for adverbs too: <b>брзо → побрзо → најбрзо</b>. Even <b>добар</b> and <b>лош</b> are regular: <b>подобар</b> (better), <b>полош</b> (worse).</p>
    <h3>Than: од, отколку</h3>
    <p>Before a noun or pronoun use <b>од</b>: <b>повисок од мене</b>. Before anything else use <b>отколку</b>: <b>подобро денес отколку вчера</b>.</p>
    <h3>The best one</h3>
    <p>With <b>нај-</b> you usually need “the”: <b>најдобриот ресторан</b>, <b>најубавата плажа</b>.</p>`, [
    L('More and less', [
      ['повеќе', 'more'],
      ['помалку', 'less / fewer', 'less', 'fewer'],
      ['отколку', 'than'],
      ['подобар', 'better'],
      ['полош', 'worse'],
      ['побрз', 'faster / quicker', 'faster', 'quicker'],
    ], [
      ['Скопје е поголемо од Охрид.', 'Skopje is bigger than Ohrid.', 'Skopje is larger than Ohrid.'],
      ['Авионот е многу побрз од возот.', 'The plane is much faster than the train.', 'The plane is a lot faster than the train.', 'The plane is much quicker than the train.'],
      ['Ова кафе е подобро од она.', 'This coffee is better than that one.', 'This coffee is better than that.'],
      ['Денес е полошо отколку вчера.', 'Today is worse than yesterday.', 'It is worse today than yesterday.'],
      ['Сакам повеќе чај отколку кафе.', 'I like tea more than coffee.', 'I prefer tea to coffee.', 'I like tea better than coffee.'],
      ['Јади помалку шеќер.', 'Eat less sugar.'],
    ]),
    L('The best', [
      ['најдобар', 'best'],
      ['најлош', 'worst'],
      ['најголем', 'biggest / largest', 'biggest', 'largest'],
      ['најубав', 'most beautiful', 'prettiest', 'nicest', 'loveliest'],
      ['најмногу', 'most / most of all', 'most', 'most of all'],
      ['омилен', 'favourite'],
    ], [
      ['Ова е најдобриот ресторан во градот.', 'This is the best restaurant in the city.', 'This is the best restaurant in town.'],
      ['Тоа беше најлошиот ден во мојот живот.', 'That was the worst day of my life.', 'It was the worst day of my life.', 'That was the worst day in my life.'],
      ['Кое е најголемото езеро во Македонија?', 'What is the biggest lake in Macedonia?', 'Which is the biggest lake in Macedonia?', 'What is the largest lake in Macedonia?', 'Which is the largest lake in Macedonia?'],
      ['Охрид е најубавиот град.', 'Ohrid is the most beautiful town.', 'Ohrid is the most beautiful city.', 'Ohrid is the prettiest town.'],
      ['Најмногу сакам да читам.', 'Most of all I like to read.', 'I like reading most of all.', 'I like to read most of all.', 'What I like most is reading.'],
      ['Кој е твојот омилен филм?', 'What is your favourite film?', 'What is your favourite movie?', 'Which is your favourite film?'],
    ]),
    L('Describing places', [
      ['тивок', 'quiet'],
      ['бучен', 'noisy / loud', 'noisy', 'loud'],
      ['чист', 'clean'],
      ['валкан', 'dirty'],
      ['модерен', 'modern'],
      ['познат', 'famous / well known', 'famous', 'well known', 'well-known', 'known'],
    ], [
      ['Нашата улица е многу тивка.', 'Our street is very quiet.'],
      ['Центарот е бучен навечер.', 'The centre is noisy in the evening.', 'The centre is noisy at night.', 'The city centre is noisy in the evening.', 'The city centre is noisy at night.'],
      ['Плажата не е чиста, валкана е.', 'The beach is not clean, it is dirty.'],
      ['Скопје има многу модерни згради.', 'Skopje has many modern buildings.', 'Skopje has a lot of modern buildings.', 'There are many modern buildings in Skopje.'],
      ['Охрид е познат по езерото.', 'Ohrid is famous for its lake.', 'Ohrid is famous for the lake.', 'Ohrid is known for its lake.'],
    ]),
  ], { title: 'Охрид или Струга?', lines: [
    ['Сашо', 'Каде ќе одиме летово, во Охрид или во Струга?', 'Where shall we go this summer, Ohrid or Struga?'],
    ['Билјана', 'Охрид е поубав, но е побучен.', 'Ohrid is more beautiful, but it is noisier.'],
    ['Сашо', 'Струга е потивка и поевтина.', 'Struga is quieter and cheaper.'],
    ['Билјана', 'Да, но во Охрид се најдобрите ресторани.', 'Yes, but the best restaurants are in Ohrid.'],
    ['Сашо', 'А плажите?', 'And the beaches?'],
    ['Билјана', 'Мислам дека плажите во Струга се почисти.', 'I think the beaches in Struga are cleaner.'],
    ['Сашо', 'Тогаш спиеме во Струга, а вечераме во Охрид!', 'Then we sleep in Struga and have dinner in Ohrid!'],
    ['Билјана', 'Тоа е најдобриот план.', 'That is the best plan.'],
  ], q: [['Which town is quieter and cheaper?', ['Struga', 'Ohrid', 'Skopje']], ['Where are the best restaurants?', ['In Ohrid', 'In Struga', 'On the beach']], ['What do they decide?', ['To sleep in Struga and eat in Ohrid', 'To stay in Ohrid', 'To stay at home']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>Here and there: three kinds of “the”</h3>
    <p>Besides <b>-от, -та, -то</b>, Macedonian has <b>-ов, -ва, -во</b> for something near you and <b>-он, -на, -но</b> for something far away: <b>кучето</b> (the dog), <b>кучево</b> (this dog here), <b>кучено</b> (that dog over there).</p>
    <h3>Plurals</h3>
    <p>Most masculine nouns add <b>-и</b> (<b>волк → волци</b>), feminine <b>-а → -и</b> (<b>птица → птици</b>), neuter <b>-о → -а</b> (<b>село → села</b>). Some are special: <b>дрво → дрвја</b>, <b>куче → кучиња</b>.</p>
    <h3>Don't do it</h3>
    <p>Signs use the polite command: <b>Не фрлајте ѓубре!</b> (Do not throw rubbish!) <b>Не газете ја тревата!</b> (Keep off the grass!)</p>`, [
    L('Animals', [
      ['куче', 'dog'],
      ['коњ', 'horse'],
      ['крава', 'cow'],
      ['птица', 'bird'],
      ['мечка', 'bear'],
      ['волк', 'wolf'],
    ], [
      ['Имаме куче и две мачки.', 'We have a dog and two cats.'],
      ['Дедо ми има коњ и крава.', 'My grandfather has a horse and a cow.', 'My grandad has a horse and a cow.'],
      ['Птиците пеат наутро.', 'The birds sing in the morning.', 'Birds sing in the morning.'],
      ['Во оваа шума живеат мечки.', 'Bears live in this forest.', 'There are bears in this forest.'],
      ['Волкот е опасно животно.', 'The wolf is a dangerous animal.', 'A wolf is a dangerous animal.'],
    ]),
    L('Landscapes', [
      ['река', 'river'],
      ['шума', 'forest / woods', 'forest', 'woods', 'wood'],
      ['поле', 'field'],
      ['рид', 'hill'],
      ['пештера', 'cave'],
      ['водопад', 'waterfall'],
    ], [
      ['Вардар е најдолгата река во Македонија.', 'The Vardar is the longest river in Macedonia.', 'Vardar is the longest river in Macedonia.'],
      ['Одиме на прошетка во шумата.', 'We are going for a walk in the forest.', 'We are going for a walk in the woods.', 'We go for a walk in the forest.', 'We go for a walk in the woods.'],
      ['Куќата е на ридот.', 'The house is on the hill.'],
      ['Пештерата е темна и студена.', 'The cave is dark and cold.'],
      ['Зад селото има големо поле.', 'Behind the village there is a big field.', 'There is a big field behind the village.', 'There is a large field behind the village.'],
      ['Водопадот е многу висок.', 'The waterfall is very high.', 'The waterfall is very tall.'],
    ]),
    L('The environment', [
      ['природа', 'nature'],
      ['загадување', 'pollution'],
      ['ѓубре', 'rubbish / litter', 'rubbish', 'litter', 'garbage', 'trash'],
      ['рециклира', 'to recycle', 'recycle'],
      ['воздух', 'air'],
      ['дрво', 'tree / wood', 'tree', 'wood'],
    ], [
      ['Ја сакам природата.', 'I love nature.', 'I like nature.'],
      ['Загадувањето во Скопје е голем проблем.', 'Pollution in Skopje is a big problem.', 'The pollution in Skopje is a big problem.'],
      ['Не фрлајте ѓубре на улица.', 'Do not throw rubbish in the street.', 'Do not throw litter in the street.', 'Do not throw garbage on the street.', 'Do not throw rubbish on the street.'],
      ['Ние рециклираме пластика и хартија.', 'We recycle plastic and paper.'],
      ['Воздухот на планина е чист.', 'The air in the mountains is clean.', 'The mountain air is clean.', 'The air in the mountains is fresh.'],
      ['Посадивме три дрвја во дворот.', 'We planted three trees in the yard.', 'We planted three trees in the garden.'],
    ]),
  ], { title: 'Излет на Водно', lines: [
    ['Наставник', 'Деца, денес сме на Водно. Погледнете го градот!', 'Children, today we are on Vodno. Look at the city!'],
    ['Лука', 'Скопје е многу мало оттука!', 'Skopje is very small from here!'],
    ['Наставник', 'Да. А што гледате над градот?', 'Yes. And what do you see above the city?'],
    ['Мила', 'Сива магла. Тоа е загадување, нели?', 'Grey fog. That is pollution, right?'],
    ['Наставник', 'Точно. Зимата воздухот е многу валкан.', 'Exactly. In winter the air is very dirty.'],
    ['Лука', 'А тука воздухот е чист, и има многу дрвја.', 'But up here the air is clean, and there are lots of trees.'],
    ['Наставник', 'Затоа е важно да ја чуваме шумата.', 'That is why it is important to look after the forest.'],
  ], q: [['Where are the children?', ['On Vodno', 'In the city centre', 'By the lake']], ['What is the grey fog?', ['Pollution', 'Rain', 'Smoke from a fire']], ['When is the air in the city very dirty?', ['In winter', 'In summer', 'At night']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>Short pronouns in a row</h3>
    <p>“To whom” comes before “what”: <b>Ти ја пратив пораката.</b> = I sent you the message. <b>ми, ти, му, ѝ, ни, ви, им</b> = to me, you, him, her, us, you, them.</p>
    <h3>In commands they move</h3>
    <p>After a command the short pronouns follow the verb: <b>Прати ми порака!</b> = Send me a message! <b>Јави ми се!</b> = Call me!</p>
    <h3>To phone: се јавува</h3>
    <p><b>Ќе ти се јавам.</b> = I will call you. The person called takes the “to” form: <b>му се јавив на Марко</b>.</p>`, [
    L('The phone', [
      ['телефон', 'phone / telephone', 'phone', 'telephone'],
      ['порака', 'message / text', 'message', 'text'],
      ['се јавува', 'to call / to phone', 'to call', 'to phone', 'call'],
      ['полнач', 'charger'],
      ['батерија', 'battery'],
      ['број', 'number'],
    ], [
      ['Ќе ти се јавам вечерва.', 'I will call you this evening.', 'I will call you tonight.', 'I will phone you this evening.', 'I will phone you tonight.'],
      ['Прати ми порака.', 'Send me a message.', 'Send me a text.', 'Text me.'],
      ['Батеријата ми е празна.', 'My battery is dead.', 'My battery is flat.', 'My battery is empty.'],
      ['Имаш ли полнач?', 'Do you have a charger?', 'Have you got a charger?'],
      ['Кој е твојот број?', 'What is your number?', 'What is your phone number?'],
      ['Телефонот ми е стар, но работи.', 'My phone is old, but it works.', 'My phone is old but it works.', 'My phone is old, but it still works.'],
    ]),
    L('The internet', [
      ['интернет', 'internet'],
      ['лозинка', 'password'],
      ['е-пошта', 'email / e-mail', 'email', 'e-mail'],
      ['симнува', 'to download / to take down', 'to download', 'download', 'to take down'],
      ['пребарува', 'to search', 'search'],
      ['апликација', 'app / application', 'app', 'application'],
    ], [
      ['Ја заборавив лозинката.', 'I forgot the password.', 'I have forgotten the password.', 'I forgot my password.', 'I have forgotten my password.'],
      ['Ќе ти пратам е-пошта.', 'I will send you an email.', 'I will email you.'],
      ['Интернетот денес е многу бавен.', 'The internet is very slow today.'],
      ['Ја симнав апликацијата.', 'I downloaded the app.', 'I have downloaded the app.', 'I downloaded the application.'],
      ['Пребарувам на интернет.', 'I am searching on the internet.', 'I am searching online.', 'I search online.', 'I am searching the internet.'],
    ]),
    L('The news', [
      ['вести', 'news', 'the news'],
      ['весник', 'newspaper', 'paper'],
      ['новинар', 'journalist (man)', 'journalist', 'reporter'],
      ['статија', 'article'],
      ['се случува', 'to happen', 'happen'],
      ['настан', 'event'],
    ], [
      ['Секоја вечер ги гледам вестите.', 'I watch the news every evening.', 'Every evening I watch the news.'],
      ['Татко ми чита весник наутро.', 'My father reads the newspaper in the morning.', 'My dad reads the paper in the morning.', 'My father reads a newspaper in the morning.', 'My dad reads the newspaper in the morning.'],
      ['Брат ми е новинар на телевизија.', 'My brother is a television journalist.', 'My brother is a journalist on television.', 'My brother is a TV journalist.', 'My brother is a TV reporter.'],
      ['Прочитав интересна статија.', 'I read an interesting article.', 'I have read an interesting article.'],
      ['Што се случува?', 'What is happening?', 'What is going on?'],
      ['Ова е голем настан за градот.', 'This is a big event for the city.', 'This is a big event for the town.'],
    ]),
  ], { title: 'Баба и телефонот', lines: [
    ['Баба', 'Сашо, телефонот пак не работи!', 'Sasho, the phone is not working again!'],
    ['Сашо', 'Бабо, батеријата е празна. Каде е полначот?', 'Grandma, the battery is dead. Where is the charger?'],
    ['Баба', 'Не знам. Во кујната, мислам.', 'I do not know. In the kitchen, I think.'],
    ['Сашо', 'Еве го. Сега работи. Што сакаш да правиш?', 'Here it is. Now it works. What do you want to do?'],
    ['Баба', 'Сакам да ги читам вестите на интернет.', 'I want to read the news on the internet.'],
    ['Сашо', 'Еве, ти ја симнав апликацијата на весникот.', "Here, I downloaded the newspaper's app for you."],
    ['Баба', 'Браво! А како да ѝ пратам порака на тетка ти?', 'Well done! And how do I send a message to your aunt?'],
  ], q: [['Why was the phone not working?', ['The battery was dead', 'It was broken', 'There was no internet']], ['What does Grandma want to read?', ['The news', 'A book', 'A recipe']], ['Who does Grandma want to message?', ["Sasho's aunt", "Sasho's mother", 'Her doctor']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Two pasts</h3>
    <p>The aorist tells what happened once: <b>Се преселивме во Скопје.</b> The imperfect describes how things were or used to be: <b>Кога бев мал, живеевме на село.</b> Its endings are <b>-в, -ше, -ше, -вме, -вте, -а</b>.</p>
    <h3>Have you ever…? The perfect</h3>
    <p>For experience use <b>сум</b> + the л-form: <b>Не сум бил во Америка.</b> = I have never been to America. A woman says <b>била</b>, a group <b>биле</b>.</p>
    <h3>Ago</h3>
    <p><b>пред</b> + time = ago: <b>пред пет години</b> = five years ago. <b>лани</b> = last year.</p>`, [
    L('Childhood', [
      ['детство', 'childhood'],
      ['роден', 'born'],
      ['играчка', 'toy'],
      ['расте', 'to grow / to grow up', 'to grow', 'to grow up', 'grow'],
      ['се сеќава', 'to remember', 'remember'],
      ['дедо', 'grandfather / grandad', 'grandfather', 'grandad', 'grandpa'],
    ], [
      ['Роден сум во Куманово.', 'I was born in Kumanovo.', '~Родена сум во Куманово.'],
      ['Моето детство беше многу среќно.', 'My childhood was very happy.'],
      ['Пораснав кај баба ми и дедо ми.', 'I grew up with my grandparents.', 'I grew up with my grandmother and grandfather.', "I grew up at my grandparents' house."],
      ['Се сеќавам на мојата прва играчка.', 'I remember my first toy.'],
      ['Кога бев мал, живеевме на село.', 'When I was little, we lived in a village.', 'When I was small, we lived in a village.', 'When I was little, we lived in the countryside.', 'When I was a child, we lived in the countryside.', 'When I was a child, we lived in a village.', '~Кога бев мала, живеевме на село.'],
    ]),
    L('Big events', [
      ['свадба', 'wedding'],
      ['се ожени', 'to get married (of a man)', 'to get married', 'to marry', 'got married'],
      ['се омажи', 'to get married (of a woman)', 'to get married', 'to marry', 'got married'],
      ['се пресели', 'to move (house)', 'to move', 'moved'],
      ['дипломира', 'to graduate', 'graduate', 'graduated'],
      ['роденден', 'birthday'],
    ], [
      ['Брат ми се ожени минатата година.', 'My brother got married last year.'],
      ['Таа се омажи за Англичанец.', 'She married an Englishman.', 'She got married to an Englishman.'],
      ['Се преселивме во Скопје пред пет години.', 'We moved to Skopje five years ago.'],
      ['Сестра ми дипломира лани.', 'My sister graduated last year.'],
      ['Свадбата беше прекрасна.', 'The wedding was wonderful.', 'The wedding was beautiful.', 'The wedding was lovely.'],
      ['Среќен роденден!', 'Happy birthday!'],
    ]),
    L('Then and now', [
      ['порано', 'before / earlier / in the past', 'before', 'earlier', 'in the past', 'used to'],
      ['сега', 'now'],
      ['тогаш', 'then / at that time', 'then', 'at that time', 'back then'],
      ['се промени', 'to change', 'change', 'changed'],
      ['никогаш', 'never'],
      ['уште', 'still / yet / more', 'still', 'yet', 'more'],
    ], [
      ['Порано пушев, а сега не пушам.', 'I used to smoke, but now I do not.', 'I used to smoke, now I do not.', 'I used to smoke, but now I do not smoke.', 'I used to smoke, and now I do not.'],
      ['Тогаш немавме телефони.', 'Back then we did not have phones.', 'Back then we had no phones.', 'At that time we had no phones.', 'At that time we did not have phones.'],
      ['Градот многу се промени.', 'The city has changed a lot.', 'The town has changed a lot.', 'The city changed a lot.', 'The town changed a lot.'],
      ['Никогаш не сум бил во Америка.', 'I have never been to America.', '~Никогаш не сум била во Америка.'],
      ['Уште живееш во истиот стан?', 'Do you still live in the same flat?', 'Do you still live in the same apartment?', 'Are you still living in the same flat?', 'Are you still living in the same apartment?'],
    ]),
  ], { title: 'Дедо раскажува', lines: [
    ['Внук', 'Дедо, каде си роден?', 'Grandpa, where were you born?'],
    ['Дедо', 'Во едно мало село кај Прилеп.', 'In a small village near Prilep.'],
    ['Внук', 'Какво беше твоето детство?', 'What was your childhood like?'],
    ['Дедо', 'Бевме сиромашни, но среќни. Немавме играчки, играхме со камења.', 'We were poor but happy. We had no toys, we played with stones.'],
    ['Внук', 'Кога се пресели во Скопје?', 'When did you move to Skopje?'],
    ['Дедо', 'Во шеесет и трета, по земјотресот. Тогаш градот беше урнат.', 'In sixty-three, after the earthquake. At that time the city was in ruins.'],
    ['Внук', 'А сега?', 'And now?'],
    ['Дедо', 'Сега сѐ е поинакво. Градот многу се промени.', 'Now everything is different. The city has changed a lot.'],
  ], q: [['Where was Grandpa born?', ['In a village near Prilep', 'In Skopje', 'In Ohrid']], ['What did he play with as a child?', ['Stones', 'Toys', 'Dogs']], ['When did he move to Skopje?', ['After the earthquake', 'Before the war', 'Last year']]] }),
);
Object.assign(C.gloss, {
  'ме': 'me', 'боли': '(it) hurts', 'болат': '(they) hurt', 'нозете': 'the legs / the feet', 'сини': 'blue (plural)', 'очи': 'eyes', 'студени': 'cold (plural)', 'рацете': 'the hands / the arms',
  'спијам': '(I) sleep', 'грбот': 'the back', 'детето': 'the child', 'болки': 'pains', 'стомакот': 'the stomach', 'земете': 'take! (polite)', 'го': 'him / it (object)', 'лекот': 'the medicine',
  'пати': 'times', 'дневно': 'a day / daily', 'ви': 'to you (polite, plural)', 'треба': 'is needed / should (ми треба = I need)', 'кај': 'at / near / to (someone’s place)', 'кашлам': '(I) cough', 'ноќе': 'at night',
  'секое': 'every (n.)', 'секој': 'every / everyone', 'секоја': 'every (f.)', 'вежбам': '(I) exercise / practise', 'половина': 'half', 'здрава': 'healthy (f.)', 'силна': 'strong (f.)', 'одмораш': '(you) rest',
  'или': 'or', 'правец': 'direction (во еден правец = one way)', 'перонот': 'the platform', 'кога': 'when', 'автобусот': 'the bus', 'две': 'two (f., n.)', 'ноќи': 'nights', 'слободна': 'free (f.)',
  'клучот': 'the key', 'хотелот': 'the hotel', 'појадокот': 'the breakfast', 'заборавај': 'forget! (не заборавај = do not forget)', 'пасошот': 'the passport', 'патуваме': '(we) travel',
  'аеродромот': 'the airport', 'границата': 'the border', 'чекавме': '(we) waited', 'часа': 'hours (after a number)', 'багажот': 'the luggage', 'строг': 'strict', 'состанокот': 'the meeting',
  'компјутерот': 'the computer', 'повторно': 'again', 'колегите': 'the colleagues', 'пријатни': 'pleasant / nice (plural)', 'задачи': 'tasks', 'барам': '(I) look for', 'платата': 'the salary',
  'вработена': 'employed (f.)', 'работата': 'the work / the job', 'завршувам': '(I) finish', 'пола': 'half', 'морам': '(I) must / have to', 'подигнам': '(I) withdraw (once)', 'штедиме': '(we) save',
  'земавме': '(we) took', 'курсот': 'the exchange rate', 'еврото': 'the euro', 'менувачницата': 'the exchange office', 'поштата': 'the post office', 'пратам': '(I) send (once)', 'марки': 'stamps',
  'требаат': 'are needed (ми требаат = I need)', 'напиши': 'write!', 'адресата': 'the address', 'пликот': 'the envelope', 'месец': 'month / moon', 'им': 'to them', 'праќам': '(I) send',
  'родителите': 'the parents', 'чешмата': 'the tap', 'скршена': 'broken (f.)', 'мајсторот': 'the repairman', 'дојде': '(he, she) came / comes', 'можете': '(you) can (polite)', 'поправите': '(you) fix (polite)',
  'утрово': 'this morning', 'светлото': 'the light', 'домати': 'tomatoes', 'компири': 'potatoes', 'домашни': 'home-made / home-grown', 'свежи': 'fresh (plural)', 'стави': 'put! / add!',
  'без': 'without', 'колачот': 'the cake', 'скршете': 'break! (polite)', 'чинијата': 'the bowl / the plate', 'солена': 'salty (f.)', 'тенџерето': 'the pot', 'шпоретот': 'the stove / the cooker',
  'тавата': 'the pan', 'жешка': 'hot (f.)', 'остар': 'sharp', 'донеси': 'bring!', 'те': 'you (object)', 'чиниите': 'the plates', 'креденецот': 'the cupboard', 'тажна': 'sad (f.)', 'шефот': 'the boss',
  'мене': 'me', 'уморни': 'tired (plural)', 'по': 'after / along / by', 'патувањето': 'the trip / the journey', 'исплашено': 'scared (n.)', 'кучето': 'the dog', 'загрижена': 'worried (f.)',
  'мислам': '(I) think', 'дека': 'that', 'мислиш': '(you) think', 'филмот': 'the film', 'согласувам': '(I) agree', 'тебе': 'you', 'моето': 'my (the, n.)', 'поинакво': 'different (n.)',
  'дојдов': '(I) came', 'летот': 'the flight', 'снегот': 'the snow', 'причината': 'the reason', 'останеме': '(we) stay', 'поголемо': 'bigger (n.)', 'авионот': 'the plane', 'подобро': 'better (n.)',
  'она': 'that (n.) / that one', 'полошо': 'worse (n.)', 'јади': 'eat!', 'најдобриот': 'the best', 'најлошиот': 'the worst', 'живот': 'life', 'кое': 'which / what (n.)', 'најголемото': 'the biggest (n.)',
  'најубавиот': 'the most beautiful', 'нашата': 'our (the, f.)', 'тивка': 'quiet (f.)', 'центарот': 'the centre', 'чиста': 'clean (f.)', 'валкана': 'dirty (f.)', 'модерни': 'modern (plural)',
  'згради': 'buildings', 'езерото': 'the lake', 'мачки': 'cats', 'птиците': 'the birds', 'пеат': '(they) sing', 'наутро': 'in the morning', 'живеат': '(they) live', 'мечки': 'bears', 'волкот': 'the wolf',
  'опасно': 'dangerous (n.)', 'животно': 'animal', 'вардар': 'the Vardar (river)', 'најдолгата': 'the longest (f.)', 'прошетка': 'walk / stroll', 'шумата': 'the forest', 'ридот': 'the hill',
  'пештерата': 'the cave', 'темна': 'dark (f.)', 'зад': 'behind', 'селото': 'the village', 'големо': 'big (n.)', 'водопадот': 'the waterfall', 'природата': 'the nature', 'загадувањето': 'the pollution',
  'проблем': 'problem', 'фрлајте': 'throw! (polite)', 'рециклираме': '(we) recycle', 'пластика': 'plastic', 'хартија': 'paper', 'воздухот': 'the air', 'посадивме': '(we) planted', 'дрвја': 'trees',
  'дворот': 'the yard', 'јавам': '(I) call (ќе ти се јавам = I will call you)', 'вечерва': 'this evening / tonight', 'прати': 'send!', 'батеријата': 'the battery', 'празна': 'empty (f.)',
  'телефонот': 'the phone', 'заборавив': '(I) forgot', 'лозинката': 'the password', 'интернетот': 'the internet', 'симнав': '(I) downloaded', 'апликацијата': 'the app', 'пребарувам': '(I) search',
  'гледам': '(I) watch / look', 'вестите': 'the news', 'прочитав': '(I) read (finished)', 'случува': 'happens (се случува = is happening)', 'куманово': 'Kumanovo (city)', 'среќно': 'happy (n.)',
  'пораснав': '(I) grew up', 'сеќавам': '(I) remember (се сеќавам)', 'прва': 'first (f.)', 'живеевме': '(we) lived / used to live', 'село': 'village / countryside', 'ожени': 'married (се ожени = he got married)',
  'минатата': 'last (the, f.)', 'година': 'year', 'омажи': 'married (се омажи = she got married)', 'англичанец': 'Englishman', 'преселивме': '(we) moved', 'пред': 'before / ago / in front of',
  'лани': 'last year', 'свадбата': 'the wedding', 'прекрасна': 'wonderful (f.)', 'пушев': '(I) used to smoke', 'пушам': '(I) smoke', 'немавме': '(we) did not have', 'телефони': 'phones',
  'промени': 'changed (се промени = has changed)', 'бил': 'been (m.)', 'била': 'been (f.)', 'америка': 'America', 'живееш': '(you) live', 'истиот': 'the same',
});
})();
