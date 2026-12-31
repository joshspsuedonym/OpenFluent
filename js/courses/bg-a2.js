// OpenFluent: Bulgarian course, part 2 (CEFR A2). Adds units 11–20, each with three lessons, tips and a story.
// Same formats as bg.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bg;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Health', 'The body, the doctor and staying well', `
    <h3>It hurts me</h3>
    <p>Pain is said back to front: <b>Боли ме главата.</b> = My head hurts (literally “the head hurts me”). <b>Боли ли те?</b> = Does it hurt? <b>Болят ме краката.</b> = My legs hurt.</p>
    <h3>Must and need: трябва да</h3>
    <p><b>Трябва да</b> + verb never changes: <b>Трябва да спя.</b> = I must sleep. <b>Трябва да почиваш.</b> = You need to rest. “I need something” is <b>Трябва ми</b>: <b>Трябва ми лекар.</b></p>
    <h3>Plurals to learn</h3>
    <p>Some body words have odd plurals: <b>око → очи</b>, <b>ухо → уши</b>, <b>ръка → ръце</b>, <b>крак → крака</b>.</p>`, [
    L('The body', [
      ['глава', 'head'],
      ['ръка', 'hand / arm', 'hand', 'arm'],
      ['крак', 'leg / foot', 'leg', 'foot'],
      ['гръб', 'back (body)', 'back'],
      ['око', 'eye'],
      ['зъб', 'tooth'],
    ], [
      ['Боли ме главата.', 'I have a headache.', 'My head hurts.', 'My head aches.', '=Главата ме боли.'],
      ['Счупих си ръката.', 'I broke my arm.', 'I have broken my arm.', 'I broke my hand.'],
      ['Кракът ми е подут.', 'My leg is swollen.', 'My foot is swollen.'],
      ['Тя има зелени очи.', 'She has green eyes.', 'She has got green eyes.'],
      ['Гърбът ме боли от вчера.', 'My back has been hurting since yesterday.', 'My back has hurt since yesterday.'],
      ['Боли ме зъб.', 'I have a toothache.', 'I have toothache.', 'My tooth hurts.', 'A tooth hurts.', '=Зъб ме боли.'],
    ]),
    L('At the doctor', [
      ['болен', 'ill / sick', 'ill', 'sick'],
      ['температура', 'temperature / fever', 'temperature', 'fever'],
      ['кашлица', 'cough'],
      ['лекарство', 'medicine (drug)', 'medicine', 'drug', 'medication'],
      ['хапче', 'pill / tablet', 'pill', 'tablet'],
      ['рецепта', 'prescription / recipe', 'prescription', 'recipe'],
    ], [
      ['Болен съм от три дни.', 'I have been ill for three days.', 'I have been sick for three days.', '~Болна съм от три дни.'],
      ['Имам висока температура.', 'I have a high temperature.', 'I have a high fever.', 'I have a fever.'],
      ['Откога имате кашлица?', 'How long have you had a cough?', 'Since when have you had a cough?', 'How long have you had the cough?', '~Откога имаш кашлица?'],
      ['Пийте това лекарство три пъти на ден.', 'Take this medicine three times a day.', 'Take this medicine three times daily.', 'Drink this medicine three times a day.'],
      ['Вземайте по едно хапче сутрин и вечер.', 'Take one pill in the morning and in the evening.', 'Take one tablet morning and evening.', 'Take one pill every morning and evening.', 'Take a pill in the morning and in the evening.'],
      ['Лекарят ми даде рецепта.', 'The doctor gave me a prescription.'],
    ]),
    L('Staying well', [
      ['здрав', 'healthy / strong', 'healthy', 'well'],
      ['здраве', 'health'],
      ['спя', 'to sleep', 'I sleep', 'sleep'],
      ['плодове', 'fruit', 'fruits'],
      ['зеленчуци', 'vegetables', 'veg'],
      ['почивам си', 'to rest', 'I rest', 'to have a rest'],
    ], [
      ['Трябва да спиш повече.', 'You need to sleep more.', 'You should sleep more.', 'You have to sleep more.', 'You must sleep more.'],
      ['Ям много плодове и зеленчуци.', 'I eat a lot of fruit and vegetables.', 'I eat lots of fruit and vegetables.', 'I eat a lot of fruits and vegetables.'],
      ['Здравето е най-важното.', 'Health is the most important thing.', 'Health is what matters most.', 'Health comes first.'],
      ['Дядо ми е на деветдесет, но е много здрав.', 'My grandfather is ninety, but he is very healthy.', 'My grandfather is ninety but very healthy.', 'My grandpa is ninety but very healthy.', 'My grandpa is ninety, but he is very healthy.'],
      ['Днес си почивам вкъщи.', 'Today I am resting at home.', 'I am resting at home today.', 'I am having a rest at home today.'],
      ['Бъди здрав!', 'Stay healthy!', 'Be well!', 'Take care!', 'Keep well!', '~Бъди здрава!'],
    ]),
  ], { title: 'При лекаря', lines: [
    ['Лекарката', 'Добър ден. Какво ви има?', 'Good afternoon. What is the matter with you?'],
    ['Никола', 'Болен съм от три дни. Имам кашлица и ме боли главата.', 'I have been ill for three days. I have a cough and a headache.'],
    ['Лекарката', 'Имате ли температура?', 'Do you have a temperature?'],
    ['Никола', 'Да, снощи беше трийсет и осем.', 'Yes, last night it was thirty-eight.'],
    ['Лекарката', 'Ще ви дам рецепта. Пийте много вода и си почивайте.', 'I will give you a prescription. Drink a lot of water and rest.'],
    ['Никола', 'Мога ли да ходя на работа?', 'Can I go to work?'],
    ['Лекарката', 'Не! Три дни вкъщи.', 'No! Three days at home.'],
  ], q: [['How long has Nikola been ill?', ['Three days', 'One week', 'One day']], ['What was his temperature last night?', ['Thirty-eight', 'Thirty-six', 'Forty']], ['Can he go to work?', ['No, he must stay at home', 'Yes, tomorrow', 'Only in the afternoon']]] }),

  U('Travel', 'Stations, hotels and planning a trip', `
    <h3>Two verbs for one action</h3>
    <p>Most verbs come in pairs. One is for an action in progress or repeated (<b>купувам</b> = I buy, I am buying), the other for one finished action (<b>купя</b>). After <b>да</b> and in plans you usually need the second: <b>Искам да купя билет.</b> = I want to buy a ticket.</p>
    <h3>The perfect: I have been</h3>
    <p><b>Съм</b> + a form in <b>-л</b>: <b>Бил съм в Гърция.</b> = I have been to Greece. The <b>-л</b> form changes for a woman and for several people: <b>била съм</b>, <b>били сме</b>. <b>Никога не съм бил там.</b> = I have never been there.</p>
    <h3>Times and places</h3>
    <p><b>в шест сутринта</b> = at six in the morning, <b>в осем вечерта</b> = at eight in the evening. “To” a town is <b>за</b> or <b>до</b>: <b>влакът за Варна</b>, <b>пътувам до Бургас</b>.</p>`, [
    L('At the station', [
      ['перон', 'platform'],
      ['разписание', 'timetable / schedule', 'timetable', 'schedule'],
      ['закъснение', 'delay'],
      ['пристигам', 'to arrive', 'I arrive', 'arrive'],
      ['тръгвам', 'to leave / to set off', 'to leave', 'to set off', 'I leave'],
      ['пътник', 'passenger / traveller', 'passenger', 'traveller', 'traveler'],
    ], [
      ['Влакът тръгва от втори перон.', 'The train leaves from platform two.', 'The train departs from platform two.', 'The train leaves from the second platform.'],
      ['Къде мога да видя разписанието?', 'Where can I see the timetable?', 'Where can I see the schedule?', 'Where can I find the timetable?'],
      ['Влакът има закъснение от двайсет минути.', 'The train is twenty minutes late.', 'The train has a twenty-minute delay.', 'The train is delayed by twenty minutes.'],
      ['Кога пристигаме в Пловдив?', 'When do we arrive in Plovdiv?', 'When do we get to Plovdiv?', 'When will we arrive in Plovdiv?', 'What time do we arrive in Plovdiv?'],
      ['Тръгваме в шест сутринта.', 'We leave at six in the morning.', 'We set off at six in the morning.', 'We are leaving at six in the morning.'],
      ['Пътниците чакат на перона.', 'The passengers are waiting on the platform.', 'The passengers wait on the platform.'],
    ]),
    L('At the hotel', [
      ['резервация', 'reservation / booking', 'reservation', 'booking'],
      ['ключ', 'key'],
      ['свободен', 'free / vacant', 'free', 'vacant', 'available'],
      ['нощувка', 'night (at a hotel) / overnight stay', 'night', 'overnight stay'],
      ['рецепция', 'reception'],
      ['асансьор', 'lift / elevator', 'lift', 'elevator'],
    ], [
      ['Имам резервация на името Петрова.', 'I have a reservation in the name of Petrova.', 'I have a booking in the name of Petrova.', 'I have a reservation under the name Petrova.', 'I have a booking under the name Petrova.'],
      ['Имате ли свободни стаи?', 'Do you have any free rooms?', 'Do you have any rooms available?', 'Do you have any vacancies?', 'Do you have free rooms?', 'Have you got any free rooms?'],
      ['Колко струва една нощувка?', 'How much is one night?', 'How much does one night cost?', 'How much is a night?', 'How much does a night cost?'],
      ['Ето ключа за стаята.', 'Here is the key to the room.', 'Here is the room key.', 'Here is the key for the room.', 'Here is the key to your room.'],
      ['Асансьорът не работи.', 'The lift is not working.', 'The elevator is not working.', 'The lift does not work.', 'The elevator does not work.', 'The lift is out of order.'],
      ['Оставете куфара на рецепцията.', 'Leave the suitcase at reception.', 'Leave your suitcase at reception.', 'Leave the suitcase at the reception.', 'Leave the suitcase at the reception desk.'],
    ]),
    L('Planning a trip', [
      ['паспорт', 'passport'],
      ['багаж', 'luggage / baggage', 'luggage', 'baggage', 'bags'],
      ['резервирам', 'to book / to reserve', 'to book', 'to reserve', 'I book'],
      ['екскурзия', 'excursion / outing', 'excursion', 'outing', 'tour'],
      ['чужбина', 'abroad / foreign lands', 'abroad'],
      ['граница', 'border / limit', 'border', 'limit', 'frontier'],
    ], [
      ['Не забравяй паспорта си!', 'Do not forget your passport!', '~Не забравяйте паспорта си!'],
      ['Багажът ни е в колата.', 'Our luggage is in the car.', 'Our bags are in the car.', 'Our baggage is in the car.'],
      ['Резервирах хотел за три нощи.', 'I booked a hotel for three nights.', 'I have booked a hotel for three nights.', 'I reserved a hotel for three nights.'],
      ['В неделя ще ходим на екскурзия до Рилския манастир.', 'On Sunday we will go on an excursion to the Rila Monastery.', 'On Sunday we are going on a trip to the Rila Monastery.', 'On Sunday we are going on an excursion to the Rila Monastery.', 'On Sunday we will go on a trip to the Rila Monastery.', 'On Sunday we will go on an outing to the Rila Monastery.'],
      ['Никога не съм бил в чужбина.', 'I have never been abroad.', '~Никога не съм била в чужбина.'],
      ['На границата чакахме два часа.', 'We waited at the border for two hours.', 'We waited two hours at the border.', 'At the border we waited for two hours.'],
    ]),
  ], { title: 'Последният влак', lines: [
    ['Ема', 'Извинете, кога тръгва влакът за Пловдив?', 'Excuse me, when does the train to Plovdiv leave?'],
    ['Касиерът', 'Последният влак тръгна преди десет минути.', 'The last train left ten minutes ago.'],
    ['Ема', 'Не! А автобус има ли?', 'Oh no! Is there a bus?'],
    ['Касиерът', 'Има автобус в десет вечерта от автогарата.', 'There is a bus at ten in the evening from the bus station.'],
    ['Ема', 'Далеч ли е автогарата?', 'Is the bus station far?'],
    ['Касиерът', 'Не, на пет минути пеша. Излезте и завийте надясно.', 'No, five minutes on foot. Go out and turn right.'],
  ], q: [['When did the last train leave?', ['Ten minutes ago', 'An hour ago', 'At ten in the evening']], ['How will Emma travel?', ['By bus', 'By train', 'By taxi']], ['How far is the bus station?', ['Five minutes on foot', 'Ten minutes by taxi', 'An hour away']]] }),

  U('Work', 'The office, finding a job and a working day', `
    <h3>Him, her, them: го, я, ги</h3>
    <p>Short object words come before the verb: <b>Видях го.</b> = I saw him. <b>Познаваш ли я?</b> = Do you know her? <b>Не ги разбирам.</b> = I do not understand them. The full set: <b>ме, те, го, я, ни, ви, ги</b>.</p>
    <h3>Colleagues, men and women</h3>
    <p>Many words for people have two forms: <b>колега / колежка</b>, <b>учител / учителка</b>, <b>лекар / лекарка</b>. Masculine plurals often end in <b>-и</b>: <b>колеги, лекари, студенти</b>.</p>
    <h3>Busy and tired</h3>
    <p>Adjectives follow the speaker: a man says <b>зает съм</b>, <b>уморен съм</b>; a woman says <b>заета съм</b>, <b>уморена съм</b>.</p>`, [
    L('The office', [
      ['колега', 'colleague (man)', 'colleague', 'co-worker'],
      ['колежка', 'colleague (woman)', 'colleague', 'co-worker'],
      ['шеф', 'boss / chief', 'boss', 'chief'],
      ['среща', 'meeting / date', 'meeting', 'date', 'appointment'],
      ['компютър', 'computer'],
      ['имейл', 'email', 'e-mail'],
    ], [
      ['Колегите ми са много приятни.', 'My colleagues are very nice.', 'My colleagues are very pleasant.', 'My co-workers are very nice.'],
      ['Шефът е на среща.', 'The boss is in a meeting.', 'The boss is at a meeting.'],
      ['Срещата започва в десет.', 'The meeting starts at ten.', 'The meeting begins at ten.'],
      ['Компютърът ми е много бавен.', 'My computer is very slow.'],
      ['Изпратих ти имейл.', 'I sent you an email.', 'I have sent you an email.', 'I sent you an e-mail.'],
      ['Новата ми колежка е от Русе.', 'My new colleague is from Ruse.'],
    ]),
    L('Finding a job', [
      ['обява', 'advertisement / notice', 'advertisement', 'advert', 'ad', 'notice'],
      ['заплата', 'salary / pay', 'salary', 'pay', 'wages'],
      ['опит', 'experience / attempt', 'experience', 'attempt', 'try'],
      ['интервю', 'interview'],
      ['кандидатствам', 'to apply', 'I apply', 'apply'],
      ['работодател', 'employer'],
    ], [
      ['Видях обява във вестника.', 'I saw an advert in the newspaper.', 'I saw an ad in the newspaper.', 'I saw an advertisement in the paper.', 'I saw an ad in the paper.', 'I saw an advertisement in the newspaper.'],
      ['Кандидатствах за работа в банка.', 'I applied for a job in a bank.', 'I applied for a job at a bank.', 'I have applied for a job at a bank.', 'I have applied for a job in a bank.'],
      ['Заплатата не е висока.', 'The salary is not high.', 'The pay is not high.', 'The wages are not high.', 'The pay is not good.'],
      ['Имате ли опит?', 'Do you have experience?', 'Do you have any experience?', 'Have you got any experience?', '~Имаш ли опит?'],
      ['Утре имам интервю.', 'Tomorrow I have an interview.', 'I have an interview tomorrow.', '=Имам интервю утре.'],
      ['Работодателят търси човек с английски.', 'The employer is looking for someone with English.', 'The employer is looking for a person with English.', 'The employer wants someone who speaks English.'],
    ]),
    L('A working day', [
      ['започвам', 'to start / to begin', 'to start', 'to begin', 'I start'],
      ['свършвам', 'to finish / to end', 'to finish', 'to end', 'I finish'],
      ['почивен ден', 'day off', 'a day off', 'holiday'],
      ['зает', 'busy / occupied', 'busy', 'occupied', 'taken'],
      ['уморен', 'tired'],
      ['смяна', 'shift / change', 'shift', 'change'],
    ], [
      ['Започвам работа в осем.', 'I start work at eight.', 'I begin work at eight.', "I start work at eight o'clock."],
      ['Кога свършваш днес?', 'When do you finish today?', 'What time do you finish today?'],
      ['Утре имам почивен ден.', 'Tomorrow I have a day off.', 'I have a day off tomorrow.', 'Tomorrow is my day off.', '=Имам почивен ден утре.'],
      ['Много съм зает тази седмица.', 'I am very busy this week.', '~Много съм заета тази седмица.'],
      ['Уморена съм, работих цял ден.', 'I am tired, I worked all day.', 'I am tired, I have worked all day.', 'I am tired, I worked the whole day.', '~Уморен съм, работих цял ден.'],
      ['Тя работи нощна смяна.', 'She works the night shift.', 'She works night shifts.', 'She is working the night shift.', 'She works nights.'],
    ]),
  ], { title: 'Интервюто', lines: [
    ['Шефката', 'Здравейте, заповядайте, седнете.', 'Hello, please come in and sit down.'],
    ['Петър', 'Благодаря. Видях обявата ви в интернет.', 'Thank you. I saw your advert on the internet.'],
    ['Шефката', 'Имате ли опит с компютри?', 'Do you have experience with computers?'],
    ['Петър', 'Да, работих пет години в банка.', 'Yes, I worked in a bank for five years.'],
    ['Шефката', 'Работата започва в осем. Не е проблем, нали?', 'Work starts at eight. That is not a problem, is it?'],
    ['Петър', 'Не, ставам рано. А каква е заплатата?', 'No, I get up early. And what is the salary?'],
  ], q: [['Where did Petar see the advert?', ['On the internet', 'In the newspaper', 'At the bank']], ['Where did he work before?', ['In a bank', 'In a school', 'In a shop']], ['What does Petar ask about at the end?', ['The salary', 'The hours', 'The office']]] }),

  U('Services', 'The bank, the post office and getting things fixed', `
    <h3>Polite requests</h3>
    <p><b>Искам да</b> is fine in a shop, but softer is <b>бих искал</b> (a man) or <b>бих искала</b> (a woman) = I would like: <b>Бих искала да изпратя колет.</b> Asking a favour: <b>Можете ли да…?</b> or <b>Бихте ли…?</b></p>
    <h3>Your and my: си</h3>
    <p>When the owner is the subject of the sentence, use <b>си</b>: <b>Покажете личната си карта.</b> = Show your ID card. <b>Той поправя колелото на сина си.</b> = He is fixing his (own) son's bike.</p>
    <h3>Broken</h3>
    <p><b>счупен</b> = broken in pieces (a glass, an arm); <b>развален</b> = not working (a machine), and also gone off (food).</p>`, [
    L('The bank', [
      ['банкомат', 'cash machine / ATM', 'cash machine', 'ATM', 'cash point'],
      ['сума', 'sum / amount', 'sum', 'amount', 'total'],
      ['превод', 'transfer / translation', 'transfer', 'translation'],
      ['такса', 'fee / charge', 'fee', 'charge'],
      ['лична карта', 'ID card / identity card', 'ID card', 'identity card', 'ID'],
      ['подпис', 'signature'],
    ], [
      ['Има ли банкомат наблизо?', 'Is there a cash machine nearby?', 'Is there an ATM nearby?', 'Is there a cash point nearby?', 'Is there an ATM near here?'],
      ['Искам да открия сметка.', 'I want to open an account.', 'I would like to open an account.', 'I want to open a bank account.', 'I would like to open a bank account.'],
      ['Каква е сумата?', 'What is the amount?', 'How much is the amount?', 'What is the total?', 'What is the sum?'],
      ['Направих превод на хазяина.', 'I made a transfer to the landlord.', 'I sent a transfer to the landlord.', 'I transferred money to the landlord.', 'I made a bank transfer to the landlord.'],
      ['Има ли такса за превода?', 'Is there a fee for the transfer?', 'Is there a charge for the transfer?'],
      ['Покажете личната си карта, моля.', 'Show your ID card, please.', 'Please show your ID card.', 'Your ID card, please.', 'Please show your identity card.'],
      ['Тук ми трябва вашият подпис.', 'I need your signature here.', 'Here I need your signature.', '=Вашият подпис ми трябва тук.'],
    ]),
    L('The post office', [
      ['колет', 'parcel / package', 'parcel', 'package'],
      ['плик', 'envelope'],
      ['марка', 'stamp / brand', 'stamp', 'brand'],
      ['адрес', 'address'],
      ['изпращам', 'to send', 'I send', 'send'],
      ['получавам', 'to receive / to get', 'to receive', 'to get', 'I receive'],
    ], [
      ['Бих искал да изпратя колет до Германия.', 'I would like to send a parcel to Germany.', 'I would like to send a package to Germany.', 'I want to send a parcel to Germany.', '~Бих искала да изпратя колет до Германия.', '~Искам да изпратя колет до Германия.'],
      ['Една марка за писмо, моля.', 'One stamp for a letter, please.', 'A stamp for a letter, please.'],
      ['Напишете адреса на плика.', 'Write the address on the envelope.', '~Напиши адреса на плика.'],
      ['Получих колета ти вчера.', 'I received your parcel yesterday.', 'I got your parcel yesterday.', 'I got your package yesterday.', 'I received your package yesterday.'],
      ['Изпращам ти снимките по имейл.', 'I am sending you the photos by email.', 'I am sending you the pictures by email.', 'I am emailing you the photos.', 'I will send you the photos by email.'],
      ['Какъв е адресът ти?', 'What is your address?', '~Какъв е адресът ви?', '~Какъв е твоят адрес?'],
    ]),
    L('Getting things fixed', [
      ['поправям', 'to fix / to repair', 'to fix', 'to repair', 'I fix'],
      ['развален', 'broken (machine) / gone off', 'broken', 'out of order', 'gone off'],
      ['майстор', 'repairman / craftsman', 'repairman', 'craftsman', 'handyman', 'master'],
      ['гаранция', 'guarantee / warranty', 'guarantee', 'warranty'],
      ['телефон', 'phone / telephone', 'phone', 'telephone'],
      ['пералня', 'washing machine'],
    ], [
      ['Пералнята е развалена.', 'The washing machine is broken.', 'The washing machine is out of order.', 'The washing machine has broken down.', 'The washing machine does not work.'],
      ['Можете ли да поправите телефона ми?', 'Can you fix my phone?', 'Can you repair my phone?', 'Could you fix my phone?', 'Could you repair my phone?', '~Можеш ли да поправиш телефона ми?'],
      ['Майсторът ще дойде в четвъртък.', 'The repairman will come on Thursday.', 'The repairman is coming on Thursday.', 'The handyman will come on Thursday.', 'The handyman is coming on Thursday.'],
      ['Телефонът е още в гаранция.', 'The phone is still under warranty.', 'The phone is still under guarantee.'],
      ['Колко време ще отнеме?', 'How long will it take?', 'How much time will it take?'],
      ['Поправям колелото на сина си.', "I am fixing my son's bike.", "I am repairing my son's bicycle.", "I am fixing my son's bicycle.", "I am repairing my son's bike.", "I fix my son's bike."],
    ]),
  ], { title: 'Пералнята', lines: [
    ['Деси', 'Ало, добър ден. Пералнята ми е развалена.', 'Hello, good afternoon. My washing machine is broken.'],
    ['Майсторът', 'Какво прави?', 'What is it doing?'],
    ['Деси', 'Нищо не прави. Не тръгва.', 'It does nothing. It does not start.'],
    ['Майсторът', 'В гаранция ли е?', 'Is it under warranty?'],
    ['Деси', 'Не, на седем години е.', 'No, it is seven years old.'],
    ['Майсторът', 'Добре, ще дойда в четвъртък сутринта. Какъв е адресът ви?', 'All right, I will come on Thursday morning. What is your address?'],
  ], q: [['What is wrong?', ['The washing machine will not start', 'The phone is broken', 'The fridge is too warm']], ['How old is the machine?', ['Seven years', 'One year', 'Two years']], ['When will the repairman come?', ['On Thursday morning', 'Today', 'On Monday evening']]] }),

  U('Cooking', 'The market, recipes and the kitchen', `
    <h3>Recipe commands</h3>
    <p>Recipes speak to <b>вие</b>: <b>нарежете</b> (cut), <b>сложете</b> (put), <b>сварете</b> (boil), <b>разбъркайте</b> (stir). To a friend: <b>нарежи, сложи, свари, разбъркай</b>.</p>
    <h3>How much</h3>
    <p>Quantities need no “of”: <b>един килограм домати</b>, <b>малко сол</b>, <b>чаша мляко</b>, <b>две лъжици олио</b>.</p>
    <h3>Plurals</h3>
    <p>Most masculine nouns add <b>-и</b> (<b>домат → домати</b>), short ones often <b>-ове</b> (<b>плод → плодове</b>). Feminine <b>-а</b> becomes <b>-и</b> (<b>краставица → краставици</b>), neuter <b>-о</b> becomes <b>-а</b> (<b>яйце → яйца</b>).</p>`, [
    L('The market', [
      ['пазар', 'market'],
      ['домат', 'tomato'],
      ['краставица', 'cucumber'],
      ['картоф', 'potato'],
      ['ябълка', 'apple'],
      ['пресен', 'fresh'],
    ], [
      ['В събота ходя на пазар.', 'On Saturday I go to the market.', 'On Saturdays I go to the market.', 'I go to the market on Saturdays.', 'I go to the market on Saturday.'],
      ['Един килограм домати, моля.', 'A kilo of tomatoes, please.', 'One kilo of tomatoes, please.', 'A kilogram of tomatoes, please.'],
      ['Краставиците са много пресни.', 'The cucumbers are very fresh.'],
      ['Картофите са евтини днес.', 'The potatoes are cheap today.', 'Potatoes are cheap today.', '=Днес картофите са евтини.'],
      ['Тези ябълки са сладки.', 'These apples are sweet.'],
      ['Хлябът пресен ли е?', 'Is the bread fresh?'],
    ]),
    L('A recipe', [
      ['сол', 'salt'],
      ['олио', 'cooking oil / oil', 'oil', 'cooking oil', 'sunflower oil'],
      ['яйце', 'egg'],
      ['лук', 'onion / onions', 'onion', 'onions'],
      ['брашно', 'flour'],
      ['нарязвам', 'to cut up / to slice / to chop', 'to cut up', 'to slice', 'to chop', 'to cut'],
    ], [
      ['Нарежете лука на ситно.', 'Chop the onion finely.', 'Cut the onion finely.', 'Finely chop the onion.', 'Chop the onions finely.'],
      ['Сложете малко сол.', 'Add a little salt.', 'Put in a little salt.', 'Add some salt.', 'Put a little salt in.', '~Сложи малко сол.'],
      ['Трябват ми три яйца и брашно.', 'I need three eggs and flour.', 'I need three eggs and some flour.'],
      ['Сложи олиото в тигана.', 'Put the oil in the pan.', 'Put the oil in the frying pan.', 'Put the oil into the pan.'],
      ['Баба нарязва хляба.', 'Grandma is slicing the bread.', 'Grandma is cutting the bread.', 'Grandma slices the bread.', 'Grandma cuts the bread.'],
      ['Без сол супата не е вкусна.', 'Without salt the soup is not tasty.', 'The soup is not tasty without salt.', 'Without salt, the soup does not taste good.', '=Супата не е вкусна без сол.'],
    ]),
    L('The kitchen', [
      ['тиган', 'frying pan / pan', 'frying pan', 'pan'],
      ['тенджера', 'pot / saucepan', 'pot', 'saucepan'],
      ['фурна', 'oven / bakery', 'oven', 'bakery'],
      ['хладилник', 'fridge / refrigerator', 'fridge', 'refrigerator'],
      ['чиния', 'plate / dish', 'plate', 'dish'],
      ['готвя', 'to cook', 'I cook', 'cook'],
    ], [
      ['В хладилника има мляко.', 'There is milk in the fridge.', 'There is milk in the refrigerator.', 'There is some milk in the fridge.', '=Мляко има в хладилника.'],
      ['Сложи тенджерата на котлона.', 'Put the pot on the stove.', 'Put the saucepan on the hob.', 'Put the pot on the hob.', 'Put the pot on the burner.', 'Put the saucepan on the stove.'],
      ['Пилето е във фурната.', 'The chicken is in the oven.'],
      ['Кой ще измие чиниите?', 'Who will wash the dishes?', 'Who will wash the plates?', 'Who is going to wash the dishes?', 'Who is going to do the dishes?', 'Who will do the dishes?'],
      ['Обичаш ли да готвиш?', 'Do you like cooking?', 'Do you like to cook?', 'Do you love cooking?', '~Обичате ли да готвите?'],
      ['Тиганът е много горещ.', 'The pan is very hot.', 'The frying pan is very hot.'],
    ]),
  ], { title: 'Рецептата на баба', lines: [
    ['Ани', 'Бабо, как се прави баница?', 'Grandma, how do you make banitsa?'],
    ['Баба', 'Лесно е. Трябват ти кори, яйца, сирене и кисело мляко.', 'It is easy. You need pastry sheets, eggs, cheese and yoghurt.'],
    ['Ани', 'Колко яйца?', 'How many eggs?'],
    ['Баба', 'Четири. Разбъркай ги със сиренето и млякото.', 'Four. Mix them with the cheese and the yoghurt.'],
    ['Ани', 'И после?', 'And then?'],
    ['Баба', 'Слагаш сместа между корите и печеш във фурната четирийсет минути.', 'You put the mixture between the sheets and bake it in the oven for forty minutes.'],
  ], q: [['What are they making?', ['Banitsa', 'Soup', 'Salad']], ['How many eggs are needed?', ['Four', 'Two', 'Six']], ['How long does it bake?', ['Forty minutes', 'Twenty minutes', 'An hour']]] }),

  U('Feelings', 'Emotions, opinions and giving reasons', `
    <h3>I am glad: радвам се</h3>
    <p>Some feelings are verbs with <b>се</b>: <b>радвам се</b> (I am glad), <b>сърдя се</b> (I am cross), <b>притеснявам се</b> (I worry), <b>страхувам се</b> (I am afraid). Another way: <b>Страх ме е.</b> = I am scared (literally “fear is me”).</p>
    <h3>Opinions</h3>
    <p><b>Мисля, че…</b> = I think that… <b>Според мен…</b> = In my opinion… <b>Прав си.</b> = You are right (to a woman: <b>Права си.</b>). <b>Съгласен съм.</b> = I agree.</p>
    <h3>Because and so</h3>
    <p><b>защото</b> = because, <b>затова</b> = that is why, so. <b>Защо?</b> = Why? The comma before <b>че</b> and <b>защото</b> is required.</p>`, [
    L('Emotions', [
      ['щастлив', 'happy'],
      ['тъжен', 'sad'],
      ['ядосан', 'angry'],
      ['притеснен', 'worried'],
      ['изненадан', 'surprised'],
      ['страх', 'fear'],
    ], [
      ['Днес съм много щастлива.', 'I am very happy today.', 'Today I am very happy.', '~Днес съм много щастлив.'],
      ['Защо си тъжен?', 'Why are you sad?', '~Защо си тъжна?'],
      ['Шефът е ядосан.', 'The boss is angry.'],
      ['Притеснена съм за майка си.', 'I am worried about my mother.', 'I am worried about my mum.', 'I am worried about my mom.', '~Притеснен съм за майка си.'],
      ['Страх ме е от кучета.', 'I am afraid of dogs.', 'I am scared of dogs.', 'Dogs scare me.'],
      ['Всички бяха изненадани.', 'Everyone was surprised.', 'Everybody was surprised.', 'All of them were surprised.'],
    ]),
    L('Opinions', [
      ['мисля', 'to think', 'I think', 'think'],
      ['мнение', 'opinion / view', 'opinion', 'view'],
      ['прав', 'right (correct) / straight', 'right', 'correct', 'straight'],
      ['съгласен', 'in agreement / agreed', 'agreed', 'in agreement', 'agree'],
      ['според', 'according to'],
      ['вярвам', 'to believe / to trust', 'to believe', 'to trust', 'I believe'],
    ], [
      ['Мисля, че си прав.', 'I think you are right.', 'I think that you are right.', '~Мисля, че си права.', '~Мисля, че сте прав.', '~Мисля, че сте права.'],
      ['Какво е твоето мнение?', 'What is your opinion?', 'What do you think?', '~Какво е вашето мнение?'],
      ['Не съм съгласен с теб.', 'I do not agree with you.', 'I disagree with you.', '~Не съм съгласна с теб.', '~Не съм съгласен с тебе.', '~Не съм съгласна с тебе.'],
      ['Според мен филмът е скучен.', 'In my opinion, the film is boring.', 'I think the film is boring.', 'In my opinion the movie is boring.', 'In my view, the film is boring.', 'In my opinion the film is boring.'],
      ['Не вярвам на рекламите.', 'I do not believe adverts.', 'I do not trust adverts.', 'I do not believe advertisements.', 'I do not believe the ads.', 'I do not trust advertising.'],
    ]),
    L('Giving reasons', [
      ['защото', 'because'],
      ['затова', "that is why / so", 'that is why', 'so', 'therefore'],
      ['защо', 'why'],
      ['причина', 'reason / cause', 'reason', 'cause'],
      ['радвам се', 'to be glad', 'I am glad', 'to be happy'],
      ['сърдя се', 'to be cross / to be angry with', 'to be cross', 'to be mad at', 'I am cross'],
    ], [
      ['Защо не дойде вчера?', 'Why did you not come yesterday?', '~Защо не дойдохте вчера?'],
      ['Не дойдох, защото бях болна.', 'I did not come because I was ill.', 'I did not come because I was sick.', '~Не дойдох, защото бях болен.'],
      ['Валеше, затова останахме вкъщи.', 'It was raining, so we stayed at home.', 'It was raining, so we stayed home.', 'It was raining, that is why we stayed at home.', 'It was raining, which is why we stayed at home.'],
      ['Радвам се да те видя.', 'I am glad to see you.', 'Nice to see you.', 'I am happy to see you.', 'Good to see you.', '~Радвам се да ви видя.'],
      ['Каква е причината?', 'What is the reason?', 'What is the cause?'],
      ['Не ми се сърди!', 'Do not be cross with me!', 'Do not be angry with me!', 'Do not be mad at me!'],
    ]),
  ], { title: 'Лош ден', lines: [
    ['Мария', 'Какво ти е? Тъжна ли си?', 'What is the matter? Are you sad?'],
    ['Елена', 'Не, ядосана съм. Шефът ми се кара пред всички.', 'No, I am angry. My boss told me off in front of everyone.'],
    ['Мария', 'Защо? Каква е причината?', 'Why? What is the reason?'],
    ['Елена', 'Закъснях, защото автобусът не дойде.', 'I was late because the bus did not come.'],
    ['Мария', 'Според мен не е прав. Не е твоя вината.', 'In my opinion he is wrong. It is not your fault.'],
    ['Елена', 'Благодаря. Радвам се, че имам приятелка като теб.', 'Thank you. I am glad I have a friend like you.'],
  ], q: [['How does Elena feel?', ['Angry', 'Happy', 'Ill']], ['Why was Elena late?', ['The bus did not come', 'She overslept', 'Her car broke down']], ['What does Maria think?', ['The boss is wrong', 'Elena is wrong', 'The bus driver is to blame']]] }),

  U('Comparisons', 'Comparing people, places and things', `
    <h3>More and most: по- and най-</h3>
    <p>Put <b>по-</b> before an adjective for “more” and <b>най-</b> for “most”, with a hyphen: <b>голям → по-голям → най-голям</b>. The same works for adverbs: <b>бързо → по-бързо</b>. Even <b>добър</b> is regular: <b>по-добър, най-добър</b>.</p>
    <h3>Than: от</h3>
    <p><b>София е по-голяма от Пловдив.</b> = Sofia is bigger than Plovdiv. With a whole clause, use <b>отколкото</b>: <b>По-лесно е, отколкото мислиш.</b></p>
    <h3>As … as: като</h3>
    <p><b>Висок е като баща си.</b> = He is as tall as his father. <b>същият, същата, същото</b> = the same: <b>същата чанта</b>.</p>`, [
    L('Bigger and smaller', [
      ['голям', 'big / large', 'big', 'large', 'great'],
      ['бърз', 'fast / quick', 'fast', 'quick'],
      ['бавен', 'slow'],
      ['лек', 'light / easy', 'light', 'easy'],
      ['широк', 'wide / broad', 'wide', 'broad'],
      ['тесен', 'narrow / tight', 'narrow', 'tight'],
    ], [
      ['София е по-голяма от Пловдив.', 'Sofia is bigger than Plovdiv.', 'Sofia is larger than Plovdiv.'],
      ['Влакът е по-бавен от автобуса.', 'The train is slower than the bus.'],
      ['Кое е най-бързото животно?', 'What is the fastest animal?', 'Which is the fastest animal?', 'Which animal is the fastest?'],
      ['Този куфар е по-лек.', 'This suitcase is lighter.', 'That suitcase is lighter.'],
      ['Улицата е много тясна.', 'The street is very narrow.'],
      ['Дунав е много широка река.', 'The Danube is a very wide river.', 'The Danube is a very broad river.'],
    ]),
    L('Better and worse', [
      ['лош', 'bad'],
      ['по-добър', 'better'],
      ['най-добър', 'best', 'the best'],
      ['по-лош', 'worse'],
      ['повече', 'more'],
      ['по-малко', 'less / fewer', 'less', 'fewer'],
    ], [
      ['Това кафе е по-добро от онова.', 'This coffee is better than that one.', 'This coffee is better than that.'],
      ['Тя е най-добрата ми приятелка.', 'She is my best friend.'],
      ['Времето днес е по-лошо от вчера.', 'The weather today is worse than yesterday.', 'Today the weather is worse than yesterday.', 'The weather is worse today than yesterday.'],
      ['Искам повече време.', 'I want more time.', 'I would like more time.'],
      ['Яж по-малко захар.', 'Eat less sugar.', '~Яжте по-малко захар.'],
      ['Не е лошо!', 'Not bad!', 'It is not bad!', 'That is not bad!'],
    ]),
    L('Same and different', [
      ['различен', 'different'],
      ['като', 'like / as / when', 'like', 'as', 'when'],
      ['подобен', 'similar'],
      ['разлика', 'difference'],
      ['сравнявам', 'to compare', 'I compare', 'compare'],
      ['близнак', 'twin'],
    ], [
      ['Ние сме близнаци, но сме много различни.', 'We are twins, but we are very different.', 'We are twins but very different.', 'We are twins, but very different.'],
      ['Той е висок като баща си.', 'He is as tall as his father.', 'He is tall like his father.', 'He is as tall as his dad.'],
      ['Каква е разликата?', 'What is the difference?'],
      ['Двата града са много подобни.', 'The two cities are very similar.', 'The two towns are very similar.', 'Both towns are very similar.', 'Both cities are very similar.'],
      ['Не сравнявай децата!', 'Do not compare the children!', 'Do not compare the kids!', '~Не сравнявайте децата!'],
      ['Имаме същата чанта!', 'We have the same bag!', 'We have got the same bag!'],
    ]),
  ], { title: 'Кой град е по-хубав?', lines: [
    ['Стефан', 'Варна е най-хубавият град в България.', 'Varna is the nicest city in Bulgaria.'],
    ['Мария', 'Не съм съгласна. Пловдив е по-стар и по-красив.', 'I do not agree. Plovdiv is older and more beautiful.'],
    ['Стефан', 'Но във Варна има море!', 'But Varna has the sea!'],
    ['Мария', 'А в Пловдив има римски театър.', 'And Plovdiv has a Roman theatre.'],
    ['Стефан', 'Лятото Варна е по-приятна. Не е толкова горещо.', 'In summer Varna is more pleasant. It is not as hot.'],
    ['Мария', 'Добре, това е вярно. Но храната в Пловдив е по-вкусна!', 'All right, that is true. But the food in Plovdiv is tastier!'],
  ], q: [['Which city does Stefan prefer?', ['Varna', 'Plovdiv', 'Sofia']], ['What does Plovdiv have?', ['A Roman theatre', 'The sea', 'A big airport']], ['What does Maria agree with?', ['Varna is more pleasant in summer', 'Varna is older', 'The food in Varna is better']]] }),

  U('Nature', 'Animals, landscapes and the environment', `
    <h3>“The” in the plural</h3>
    <p>Plurals ending in <b>-а</b> or <b>-я</b> take <b>-та</b>: <b>кучета → кучетата</b>, <b>полета → полетата</b>. All other plurals take <b>-те</b>: <b>птици → птиците</b>, <b>мечки → мечките</b>, <b>коне → конете</b>.</p>
    <h3>Two of a masculine thing</h3>
    <p>After a number, masculine things take <b>-а</b>: <b>два коня</b>, <b>три върха</b>, <b>пет града</b>. With “many” or no number, use the normal plural: <b>много коне</b>.</p>
    <h3>Must: трябва да</h3>
    <p><b>Трябва да пазим природата.</b> = We must protect nature. “Must not” is <b>не трябва да</b>, and “do not!” is <b>не</b> + the command: <b>Не хвърляй боклук!</b></p>`, [
    L('Animals', [
      ['куче', 'dog'],
      ['котка', 'cat'],
      ['кон', 'horse'],
      ['крава', 'cow'],
      ['птица', 'bird'],
      ['мечка', 'bear'],
    ], [
      ['Кучето ни се казва Шаро.', 'Our dog is called Sharo.', "Our dog's name is Sharo."],
      ['Котката лежи на слънце.', 'The cat is lying in the sun.', 'The cat lies in the sun.'],
      ['Дядо ми има крава и два коня.', 'My grandfather has a cow and two horses.', 'My grandpa has a cow and two horses.'],
      ['В Рила живеят мечки.', 'Bears live in Rila.', 'There are bears in Rila.', 'Bears live in the Rila mountains.', '=Мечки живеят в Рила.'],
      ['Птиците пеят сутрин.', 'The birds sing in the morning.', 'Birds sing in the morning.', 'The birds are singing in the morning.'],
    ]),
    L('Landscapes', [
      ['река', 'river'],
      ['езеро', 'lake'],
      ['гора', 'forest / woods', 'forest', 'woods', 'wood'],
      ['връх', 'peak / top / summit', 'peak', 'top', 'summit'],
      ['поле', 'field / plain', 'field', 'plain'],
      ['плаж', 'beach'],
    ], [
      ['Реката е много дълбока.', 'The river is very deep.'],
      ['Седемте рилски езера са много красиви.', 'The Seven Rila Lakes are very beautiful.', 'The Seven Rila Lakes are very pretty.'],
      ['Разхождаме се в гората.', 'We are walking in the forest.', 'We walk in the woods.', 'We are walking in the woods.', 'We walk in the forest.', 'We are taking a walk in the forest.'],
      ['Мусала е най-високият връх на Балканите.', 'Musala is the highest peak in the Balkans.', 'Musala is the highest peak of the Balkans.', 'Musala is the highest mountain in the Balkans.'],
      ['Около селото има големи полета.', 'There are big fields around the village.', 'Around the village there are large fields.', 'There are large fields around the village.'],
      ['Плажът е пълен с хора.', 'The beach is full of people.'],
    ]),
    L('The environment', [
      ['природа', 'nature'],
      ['боклук', 'rubbish / litter / garbage', 'rubbish', 'litter', 'garbage', 'trash'],
      ['замърсяване', 'pollution'],
      ['пазя', 'to protect / to look after / to keep', 'to protect', 'to look after', 'to keep', 'to guard'],
      ['рециклирам', 'to recycle', 'I recycle', 'recycle'],
      ['чист', 'clean / pure', 'clean', 'pure'],
    ], [
      ['Обичам природата.', 'I love nature.', 'I like nature.'],
      ['Не хвърляй боклук на улицата!', 'Do not throw rubbish in the street!', 'Do not throw litter on the street!', 'Do not drop litter in the street!', 'Do not throw garbage on the street!', '~Не хвърляйте боклук на улицата!'],
      ['Замърсяването на въздуха е голям проблем.', 'Air pollution is a big problem.', 'Air pollution is a major problem.', 'The pollution of the air is a big problem.'],
      ['Трябва да пазим природата.', 'We must protect nature.', 'We have to protect nature.', 'We need to protect nature.', 'We should protect nature.'],
      ['Рециклираш ли пластмаса?', 'Do you recycle plastic?', '~Рециклирате ли пластмаса?'],
      ['Водата в езерото е много чиста.', 'The water in the lake is very clean.', 'The lake water is very clean.'],
    ]),
  ], { title: 'В планината', lines: [
    ['Никола', 'Виж, онзи връх там е Мусала!', 'Look, that peak there is Musala!'],
    ['Ема', 'Много е висок. Ще стигнем ли догоре?', 'It is very high. Will we get to the top?'],
    ['Никола', 'Не днес. Днес отиваме до езерото.', 'Not today. Today we are going to the lake.'],
    ['Ема', 'Има ли мечки в тази гора?', 'Are there bears in this forest?'],
    ['Никола', 'Има, но не се страхувай. Те се страхуват от хората.', 'There are, but do not be afraid. They are afraid of people.'],
    ['Ема', 'Добре. А защо има толкова боклук тук?', 'All right. And why is there so much rubbish here?'],
    ['Никола', 'Не знам. Хайде да го съберем.', 'I do not know. Let us pick it up.'],
  ], q: [['Where are they going today?', ['To the lake', 'To the top of Musala', 'To the village']], ['What is Emma afraid of?', ['Bears', 'The height', 'The rain']], ['What do they decide to do about the rubbish?', ['Pick it up', 'Call the police', 'Take a photo']]] }),

  U('Technology', 'Phones, the internet and the news', `
    <h3>To me, to you: ми, ти, му, ѝ</h3>
    <p>Short words for “to someone” also come before the verb: <b>Обади ми се.</b> = Call me. <b>Пратих ти съобщение.</b> = I sent you a message. <b>Кажи му.</b> = Tell him. The set: <b>ми, ти, му, ѝ, ни, ви, им</b>.</p>
    <h3>Word order of short words</h3>
    <p>“To whom” comes before “what”: <b>Дадох му го.</b> = I gave it to him. After a command they follow the verb: <b>Дай ми го!</b></p>
    <h3>Borrowed words</h3>
    <p>Many technology words are borrowed and behave like any noun: <b>интернетът</b>, <b>сайтът</b>, <b>в сайта</b>, <b>паролата</b>.</p>`, [
    L('Phones', [
      ['зарядно', 'charger'],
      ['батерия', 'battery'],
      ['съобщение', 'message / text', 'message', 'text', 'text message'],
      ['обаждам се', 'to call / to phone', 'to call', 'to phone', 'to ring'],
      ['номер', 'number'],
      ['приложение', 'app / application', 'app', 'application'],
    ], [
      ['Батерията ми е почти празна.', 'My battery is almost empty.', 'My battery is almost dead.', 'My battery is almost flat.', 'My battery is nearly empty.'],
      ['Имаш ли зарядно?', 'Do you have a charger?', 'Have you got a charger?', '~Имате ли зарядно?'],
      ['Пратих ти съобщение.', 'I sent you a message.', 'I have sent you a message.', 'I texted you.', 'I sent you a text.'],
      ['Обади ми се довечера.', 'Call me tonight.', 'Call me this evening.', 'Give me a call tonight.', 'Ring me tonight.', 'Phone me this evening.', '~Обадете ми се довечера.'],
      ['Какъв е номерът ти?', 'What is your number?', 'What is your phone number?', '~Какъв е номерът ви?'],
      ['Изтеглих ново приложение.', 'I downloaded a new app.', 'I have downloaded a new app.'],
    ]),
    L('The internet', [
      ['интернет', 'internet', 'the internet'],
      ['парола', 'password'],
      ['сайт', 'website / site', 'website', 'site'],
      ['мрежа', 'network / net', 'network', 'net'],
      ['връзка', 'connection / link', 'connection', 'link', 'signal'],
      ['профил', 'profile / account', 'profile', 'account'],
    ], [
      ['Интернетът тук е много бавен.', 'The internet here is very slow.', 'The internet is very slow here.'],
      ['Забравих си паролата.', 'I forgot my password.', 'I have forgotten my password.'],
      ['Няма връзка.', 'There is no connection.', 'There is no signal.', 'No connection.'],
      ['Влез в сайта на общината.', 'Go to the website of the municipality.', 'Go to the town council website.', 'Visit the municipality website.', 'Go to the municipal website.', "Go to the council's website."],
      ['Сестра ми е по цял ден в социалните мрежи.', 'My sister is on social media all day.', 'My sister is on social networks all day.', 'My sister spends all day on social media.', 'My sister is on social media all day long.'],
      ['Направих си профил.', 'I made myself a profile.', 'I created a profile.', 'I made a profile.', 'I set up a profile.', 'I made an account.'],
    ]),
    L('The news', [
      ['новини', 'news'],
      ['вестник', 'newspaper / paper', 'newspaper', 'paper'],
      ['статия', 'article'],
      ['журналист', 'journalist / reporter', 'journalist', 'reporter'],
      ['събитие', 'event'],
      ['случва се', 'to happen', 'it happens', 'happen'],
    ], [
      ['Гледаш ли новините?', 'Do you watch the news?', 'Are you watching the news?', '~Гледате ли новините?'],
      ['Баща ми чете вестник всяка сутрин.', 'My father reads a newspaper every morning.', 'My father reads the paper every morning.', 'My dad reads the newspaper every morning.', 'My father reads the newspaper every morning.'],
      ['Прочетох интересна статия за пчелите.', 'I read an interesting article about bees.', 'I have read an interesting article about bees.', 'I read an interesting article about the bees.'],
      ['Журналистите чакат пред сградата.', 'The journalists are waiting in front of the building.', 'Journalists are waiting outside the building.', 'The journalists are waiting outside the building.', 'The reporters are waiting in front of the building.'],
      ['Какво се случи?', 'What happened?', 'What has happened?'],
      ['Концертът беше голямо събитие.', 'The concert was a big event.', 'The concert was a great event.', 'The concert was a major event.'],
    ]),
  ], { title: 'Без телефон', lines: [
    ['Георги', 'Защо не ми отговори снощи? Пратих ти пет съобщения!', 'Why did you not answer me last night? I sent you five messages!'],
    ['Деси', 'Батерията ми беше празна, а зарядното беше в офиса.', 'My battery was dead and the charger was at the office.'],
    ['Георги', 'Притесних се. Мислех, че нещо се е случило.', 'I was worried. I thought something had happened.'],
    ['Деси', 'Нищо не се случи. Четох книга и спах.', 'Nothing happened. I read a book and slept.'],
    ['Георги', 'Без телефон, без интернет, без новини?', 'Without a phone, without the internet, without the news?'],
    ['Деси', 'Да. Беше най-хубавата ми вечер от месеци!', 'Yes. It was my best evening in months!'],
  ], q: [['Why did Desi not answer?', ['Her battery was dead', 'She was angry', 'She lost her phone']], ['Where was the charger?', ['At the office', 'At home', "At Georgi's"]], ['How was her evening?', ['Very good', 'Boring', 'Terrible']]] }),

  U('Life stories', 'Childhood, big events and then and now', `
    <h3>Used to: the imperfect</h3>
    <p>For background and habits in the past, Bulgarian has a second past tense: <b>Когато бях малък, играех навън.</b> = When I was little, I used to play outside. Its forms: <b>играех, играеше, играеше, играехме, играехте, играеха</b>.</p>
    <h3>Two pasts in one story</h3>
    <p>The imperfect sets the scene, the aorist moves the story on: <b>Валеше дъжд</b> (it was raining), <b>когато тя пристигна</b> (when she arrived).</p>
    <h3>Born and married</h3>
    <p><b>Роден съм</b> / <b>родена съм</b> = I was born. <b>Оженихме се</b> = we got married; a man <b>се жени</b>, a woman <b>се омъжва</b>. <b>преди десет години</b> = ten years ago.</p>`, [
    L('Childhood', [
      ['детство', 'childhood'],
      ['село', 'village'],
      ['роден', 'born'],
      ['спомен', 'memory (of something)', 'memory', 'recollection'],
      ['играя', 'to play', 'I play', 'play'],
      ['израснах', 'I grew up'],
    ], [
      ['Роден съм в малко село.', 'I was born in a small village.', '~Родена съм в малко село.'],
      ['Детството ми беше щастливо.', 'My childhood was happy.', 'I had a happy childhood.'],
      ['Когато бях малък, играех футбол всеки ден.', 'When I was little, I played football every day.', 'When I was small, I played football every day.', 'When I was a child, I used to play football every day.', 'When I was little, I used to play football every day.', 'When I was a kid, I played football every day.', '~Когато бях малка, играех футбол всеки ден.'],
      ['Израснах във Велико Търново.', 'I grew up in Veliko Tarnovo.'],
      ['Имам хубави спомени от селото.', 'I have nice memories of the village.', 'I have good memories of the village.', 'I have fond memories of the village.'],
    ]),
    L('Big events', [
      ['сватба', 'wedding'],
      ['женя се', 'to get married (of a man) / to marry', 'to get married', 'to marry'],
      ['развод', 'divorce'],
      ['пенсия', 'pension / retirement', 'pension', 'retirement'],
      ['завършвам', 'to graduate / to complete', 'to graduate', 'to complete', 'I graduate'],
      ['премествам се', 'to move (house)', 'to move', 'to move house'],
    ], [
      ['Сватбата беше през юни.', 'The wedding was in June.'],
      ['Оженихме се преди десет години.', 'We got married ten years ago.', 'We married ten years ago.'],
      ['Сестра ми завърши университет миналата година.', 'My sister graduated from university last year.', 'My sister finished university last year.', 'My sister graduated last year.'],
      ['Преместихме се в София, когато бях на осем.', 'We moved to Sofia when I was eight.', 'We moved to Sofia when I was eight years old.'],
      ['След развода тя живее сама.', 'After the divorce she lives alone.', 'Since the divorce she has lived alone.', 'After the divorce, she lives on her own.', 'Since the divorce she has been living alone.'],
      ['Дядо ми е в пенсия от пет години.', 'My grandfather has been retired for five years.', 'My grandpa has been retired for five years.'],
    ]),
    L('Then and now', [
      ['преди', 'before / ago', 'before', 'ago'],
      ['сега', 'now'],
      ['тогава', 'then / at that time', 'then', 'at that time'],
      ['винаги', 'always'],
      ['никога', 'never'],
      ['промяна', 'change'],
    ], [
      ['Преди тук имаше кино.', 'There used to be a cinema here.', 'There was a cinema here before.', 'Before, there was a cinema here.'],
      ['Сега живея в Лондон.', 'Now I live in London.', 'I live in London now.', '=Живея в Лондон сега.'],
      ['Тогава нямахме телефони.', 'Back then we did not have phones.', 'Then we had no phones.', 'At that time we did not have phones.', 'We did not have phones then.', 'Back then we had no phones.'],
      ['Баба винаги ни правеше баница в неделя.', 'Grandma always made us banitsa on Sundays.', 'Grandma always used to make banitsa for us on Sunday.', 'Grandma always made banitsa for us on Sundays.', 'Grandma always made us banitsa on Sunday.'],
      ['Никога не забравям рождените дни.', 'I never forget birthdays.'],
      ['Градът мина през много промени.', 'The town went through many changes.', 'The city has gone through many changes.', 'The city went through a lot of changes.', 'The town has gone through many changes.'],
    ]),
  ], { title: 'Старата снимка', lines: [
    ['Ани', 'Дядо, кой е това момче на снимката?', 'Grandpa, who is this boy in the photo?'],
    ['Дядо', 'Това съм аз. Бях на десет години.', 'That is me. I was ten years old.'],
    ['Ани', 'Къде живеехте тогава?', 'Where did you live then?'],
    ['Дядо', 'На село, близо до Габрово. Нямахме телевизор, но винаги играехме навън.', 'In a village near Gabrovo. We did not have a television, but we always played outside.'],
    ['Ани', 'Кога се преместихте в града?', 'When did you move to the city?'],
    ['Дядо', 'Когато завърших училище. Тогава се запознах с баба ти.', 'When I finished school. That was when I met your grandmother.'],
  ], q: [['How old was Grandpa in the photo?', ['Ten', 'Five', 'Twenty']], ['Where did he live as a child?', ['In a village near Gabrovo', 'In Sofia', 'By the sea']], ['When did he meet Grandma?', ['When he moved to the city', 'At school', 'At a wedding']]] }),
);
Object.assign(C.gloss, {
  'боли': '(it) hurts', 'ме': 'me', 'главата': 'the head', 'счупих': '(I) broke', 'ръката': 'the arm / the hand', 'кракът': 'the leg / the foot',
  'подут': 'swollen', 'зелени': 'green', 'очи': 'eyes', 'гърбът': 'the back', 'висока': 'high / tall', 'откога': 'since when / how long',
  'пийте': 'drink! / take! (medicine)', 'пъти': 'times', 'вземайте': 'take! (regularly)', 'сутрин': 'in the morning / mornings',
  'лекарят': 'the doctor', 'даде': '(he, she) gave', 'трябва': 'must / need to / have to', 'спиш': '(you) sleep', 'здравето': 'the health',
  'най-важното': 'the most important thing', 'деветдесет': 'ninety', 'почивам': '(I) rest (почивам си)', 'бъди': 'be!', 'втори': 'second',
  'видя': '(I) see (да видя)', 'разписанието': 'the timetable', 'кога': 'when', 'пристигаме': '(we) arrive', 'тръгваме': '(we) leave / set off',
  'сутринта': 'in the morning', 'пътниците': 'the passengers', 'перона': 'the platform', 'името': 'the name', 'петрова': 'Petrova (surname)',
  'свободни': 'free / vacant', 'ето': 'here is / here are', 'ключа': 'the key', 'асансьорът': 'the lift', 'оставете': 'leave!',
  'куфара': 'the suitcase', 'рецепцията': 'reception', 'забравяй': "forget! (не забравяй = don't forget)", 'паспорта': 'the passport',
  'багажът': 'the luggage', 'резервирах': '(I) booked', 'нощи': 'nights', 'рилския': 'Rila (adj.)', 'манастир': 'monastery', 'бил': 'been (m.)',
  'границата': 'the border', 'чакахме': '(we) waited', 'два': 'two (m.)', 'колегите': 'the colleagues', 'приятни': 'nice / pleasant',
  'шефът': 'the boss', 'срещата': 'the meeting', 'започва': '(it) starts', 'компютърът': 'the computer', 'изпратих': '(I) sent', 'новата': 'the new',
  'русе': 'Ruse (city)', 'във': 'in (before в, ф)', 'вестника': 'the newspaper', 'кандидатствах': '(I) applied', 'заплатата': 'the salary',
  'работодателят': 'the employer', 'търси': '(he, she) looks for', 'човек': 'person / man / someone', 'свършваш': '(you) finish',
  'почивен': 'free / rest (почивен ден = day off)', 'уморена': 'tired', 'работих': '(I) worked', 'цял': 'whole / all', 'нощна': 'night (adj.)',
  'открия': '(I) open (да открия)', 'каква': 'what / what kind of (f.)', 'сумата': 'the amount', 'направих': '(I) made / did',
  'хазяина': 'the landlord', 'превода': 'the transfer', 'покажете': 'show!', 'личната': 'the personal (лична карта = ID card)', 'тук': 'here',
  'вашият': 'your (formal)', 'бих': 'would (бих искал = I would like)', 'искал': 'wanted / liked (бих искал = I would like)',
  'изпратя': '(I) send (да изпратя)', 'германия': 'Germany', 'напишете': 'write!', 'адреса': 'the address', 'плика': 'the envelope',
  'получих': '(I) received', 'колета': 'the parcel', 'снимките': 'the photos', 'адресът': 'the address', 'пералнята': 'the washing machine',
  'развалена': 'broken', 'можете': '(you) can', 'поправите': '(you) fix (да поправите)', 'телефона': 'the phone', 'майсторът': 'the repairman',
  'дойде': '(he, she) comes / came / (you) came', 'четвъртък': 'Thursday', 'телефонът': 'the phone', 'време': 'time / weather',
  'отнеме': '(it) take (time)', 'колелото': 'the bike / the wheel', 'сина': 'the son', 'килограм': 'kilo / kilogram', 'домати': 'tomatoes',
  'краставиците': 'the cucumbers', 'пресни': 'fresh', 'картофите': 'the potatoes', 'тези': 'these', 'ябълки': 'apples', 'сладки': 'sweet',
  'нарежете': 'cut up! / chop!', 'лука': 'the onion', 'ситно': 'finely', 'сложете': 'put! / add!',
  'трябват': '(they) are needed (трябват ми = I need)', 'яйца': 'eggs', 'сложи': 'put! / add!', 'олиото': 'the oil', 'тигана': 'the pan',
  'нарязва': '(he, she) cuts up / slices', 'хляба': 'the bread', 'хладилника': 'the fridge', 'тенджерата': 'the pot',
  'котлона': 'the hob / the stove', 'пилето': 'the chicken', 'фурната': 'the oven', 'кой': 'who', 'измие': '(he, she) wash (ще измие)',
  'чиниите': 'the plates / the dishes', 'готвиш': '(you) cook', 'тиганът': 'the pan', 'горещ': 'hot', 'щастлива': 'happy', 'притеснена': 'worried',
  'кучета': 'dogs', 'всички': 'everyone / all', 'бяха': '(they) were', 'изненадани': 'surprised', 'че': 'that', 'твоето': 'your', 'теб': 'you',
  'мен': 'me', 'филмът': 'the film', 'скучен': 'boring', 'рекламите': 'the adverts', 'дойдох': '(I) came', 'болна': 'ill / sick',
  'валеше': 'it was raining', 'останахме': '(we) stayed', 'радвам': '(I) am glad (радвам се)', 'причината': 'the reason',
  'сърди': 'be cross (не ми се сърди)', 'по-голяма': 'bigger', 'по-бавен': 'slower', 'автобуса': 'the bus', 'кое': 'which / what (n.)',
  'най-бързото': 'the fastest', 'животно': 'animal', 'по-лек': 'lighter', 'улицата': 'the street', 'тясна': 'narrow', 'дунав': 'the Danube',
  'широка': 'wide', 'по-добро': 'better', 'онова': 'that (one)', 'най-добрата': 'the best', 'времето': 'the weather / the time', 'по-лошо': 'worse',
  'яж': 'eat!', 'лошо': 'bad', 'ние': 'we', 'близнаци': 'twins', 'различни': 'different', 'разликата': 'the difference', 'двата': 'the two',
  'града': 'towns / the town', 'подобни': 'similar', 'сравнявай': 'compare!', 'децата': 'the children', 'същата': 'the same', 'кучето': 'the dog',
  'шаро': "Sharo (dog's name)", 'лежи': '(he, she) lies', 'коня': 'horses (after a number)', 'рила': 'Rila (mountains)', 'живеят': '(they) live',
  'мечки': 'bears', 'птиците': 'the birds', 'пеят': '(they) sing', 'реката': 'the river', 'дълбока': 'deep', 'седемте': 'the seven',
  'рилски': 'Rila (adj.)', 'езера': 'lakes', 'красиви': 'beautiful', 'разхождаме': '(we) walk (разхождаме се)', 'гората': 'the forest',
  'мусала': 'Musala (peak)', 'най-високият': 'the highest', 'балканите': 'the Balkans', 'около': 'around', 'селото': 'the village', 'големи': 'big',
  'полета': 'fields', 'плажът': 'the beach', 'пълен': 'full', 'хора': 'people', 'природата': 'nature', 'хвърляй': 'throw!',
  'замърсяването': 'the pollution', 'въздуха': 'the air', 'проблем': 'problem', 'пазим': '(we) protect', 'рециклираш': '(you) recycle',
  'пластмаса': 'plastic', 'водата': 'the water', 'езерото': 'the lake', 'чиста': 'clean', 'батерията': 'the battery', 'почти': 'almost',
  'празна': 'empty', 'пратих': '(I) sent', 'обади': 'call! (обади ми се)', 'номерът': 'the number', 'изтеглих': '(I) downloaded', 'ново': 'new',
  'интернетът': 'the internet', 'забравих': '(I) forgot', 'паролата': 'the password', 'влез': 'go in! / log in!', 'сайта': 'the website',
  'общината': 'the municipality', 'социалните': 'the social', 'мрежи': 'networks', 'гледаш': '(you) watch', 'новините': 'the news',
  'чете': '(he, she) reads', 'всяка': 'every', 'прочетох': '(I) read (finished)', 'пчелите': 'the bees', 'журналистите': 'the journalists',
  'пред': 'in front of', 'сградата': 'the building', 'случи': 'happened (се случи)', 'концертът': 'the concert', 'голямо': 'big',
  'детството': 'the childhood', 'щастливо': 'happy', 'когато': 'when', 'играех': 'I used to play / I was playing', 'всеки': 'every',
  'велико': 'Veliko (Veliko Tarnovo)', 'търново': 'Tarnovo (city)', 'хубави': 'nice / good', 'спомени': 'memories', 'сватбата': 'the wedding',
  'юни': 'June', 'оженихме': '(we) married (се оженихме = we got married)', 'завърши': '(he, she) graduated / finished', 'университет': 'university',
  'миналата': 'last (f.)', 'преместихме': '(we) moved (се преместихме)', 'развода': 'the divorce', 'сама': 'alone (f.)',
  'имаше': 'there was / (he, she) had', 'живея': '(I) live', 'лондон': 'London', 'нямахме': '(we) did not have', 'телефони': 'phones',
  'правеше': '(he, she) used to make', 'забравям': '(I) forget', 'рождените': 'the birth (рождените дни = birthdays)',
  'градът': 'the town / the city', 'мина': '(it) went / passed', 'промени': 'changes',
});
})();
