// OpenFluent: Macedonian course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as mk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.mk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>Have done: имам направено</h3>
    <p>Macedonian has a perfect made with <b>има</b> and a form in <b>-но, -то</b>: <b>Имам платено кирија.</b> = I have paid the rent. It stresses the result, now. The form never changes: <b>имаме спакувано</b>, <b>немаат платено</b>.</p>
    <h3>Which, who: што, кој</h3>
    <p><b>што</b> joins any clause: <b>станот што го изнајмив</b> (the flat that I rented). <b>кој, која, кое, кои</b> are more formal: <b>соседот кој живее горе</b>.</p>
    <h3>It broke down</h3>
    <p>Things that break or go wrong often take <b>се</b>: <b>Се расипа машината.</b> = The machine broke down.</p>`, [
    L('Renting', [
      ['кирија', 'rent'],
      ['изнајмува', 'to rent / to let', 'to rent', 'to let', 'rent'],
      ['сопственик', 'owner / landlord', 'owner', 'landlord'],
      ['договор', 'contract / agreement', 'contract', 'agreement'],
      ['депозит', 'deposit'],
      ['наместен', 'furnished'],
    ], [
      ['Колку е киријата за овој стан?', 'How much is the rent for this flat?', 'How much is the rent for this apartment?', 'What is the rent for this flat?'],
      ['Изнајмуваме стан во центарот.', 'We rent a flat in the centre.', 'We are renting a flat in the centre.', 'We rent an apartment in the centre.', 'We are renting an apartment in the city centre.'],
      ['Сопственикот бара депозит од две кирии.', "The landlord wants a deposit of two months' rent.", 'The owner is asking for a deposit of two rents.', 'The landlord is asking for a deposit of two months of rent.'],
      ['Го потпишавме договорот вчера.', 'We signed the contract yesterday.', 'Yesterday we signed the contract.'],
      ['Станот е целосно наместен.', 'The flat is fully furnished.', 'The apartment is fully furnished.', 'The flat is completely furnished.'],
    ]),
    L('Problems at home', [
      ['протекува', 'to leak', 'leak'],
      ['греење', 'heating'],
      ['мувла', 'mould', 'mold'],
      ['сосед', 'neighbour (man)', 'neighbour'],
      ['бучава', 'noise'],
      ['се расипа', 'to break down', 'broke down', 'to stop working'],
    ], [
      ['Покривот протекува кога врне.', 'The roof leaks when it rains.'],
      ['Греењето не работи од вчера.', 'The heating has not been working since yesterday.', 'The heating has not worked since yesterday.'],
      ['Во бањата има мувла.', 'There is mould in the bathroom.', 'The bathroom has mould.'],
      ['Соседот прави голема бучава навечер.', 'The neighbour makes a lot of noise in the evening.', 'The neighbour makes a lot of noise at night.', 'The neighbour is very noisy in the evening.'],
      ['Се расипа машината за перење.', 'The washing machine broke down.', 'The washing machine has broken down.'],
    ]),
    L('Moving', [
      ['селидба', 'move (to a new home) / removal', 'move', 'removal', 'moving'],
      ['кутија', 'box'],
      ['спакува', 'to pack', 'pack'],
      ['камион', 'lorry / truck', 'lorry', 'truck', 'van'],
      ['се всели', 'to move in', 'move in', 'moved in'],
      ['ормар', 'wardrobe / cupboard', 'wardrobe', 'closet'],
    ], [
      ['Селидбата е следната сабота.', 'The move is next Saturday.', 'We are moving next Saturday.'],
      ['Имаме спакувано дваесет кутии.', 'We have packed twenty boxes.'],
      ['Ќе изнајмиме камион за еден ден.', 'We will rent a truck for one day.', 'We will hire a lorry for a day.', 'We will rent a van for a day.', 'We will hire a van for one day.'],
      ['Се вселивме во новиот стан минатиот месец.', 'We moved into the new flat last month.', 'We moved into the new apartment last month.', 'Last month we moved into the new flat.'],
      ['Ормарот не може да влезе низ вратата.', 'The wardrobe cannot get through the door.', 'The wardrobe does not fit through the door.', 'The wardrobe will not go through the door.'],
    ]),
  ], { title: 'Новиот стан', lines: [
    ['Сопственик', 'Ова е дневната соба. Станот е наместен.', 'This is the living room. The flat is furnished.'],
    ['Елена', 'Убав е. Колку е киријата?', 'It is nice. How much is the rent?'],
    ['Сопственик', 'Двесте и педесет евра месечно, плус сметките.', 'Two hundred and fifty euros a month, plus the bills.'],
    ['Елена', 'Има ли греење?', 'Is there heating?'],
    ['Сопственик', 'Има централно греење. И соседите се многу тивки.', 'There is central heating. And the neighbours are very quiet.'],
    ['Елена', 'Добро. Кога може да се вселам?', 'Good. When can I move in?'],
    ['Сопственик', 'Штом го потпишеме договорот.', 'As soon as we sign the contract.'],
  ], q: [['How much is the rent?', ['250 euros a month', '200 euros a month', '500 euros a month']], ['What kind of heating is there?', ['Central heating', 'No heating', 'A wood stove']], ['When can Elena move in?', ['After signing the contract', 'Next year', 'Tomorrow morning']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>Would: би</h3>
    <p><b>би</b> + the л-form makes “would”: <b>би сакал</b> (I would like, said by a man), <b>би сакала</b> (a woman), <b>би сакале</b> (we, they). <b>би</b> never changes.</p>
    <h3>Verbs into nouns</h3>
    <p>Almost any imperfective verb makes a noun in <b>-ње</b>: <b>учи → учење</b> (learning), <b>чита → читање</b>, <b>пишува → пишување</b>.</p>
    <h3>Pass and fail</h3>
    <p><b>положи испит</b> = pass an exam; <b>падна на испит</b> = failed an exam (literally “fell”).</p>`, [
    L('Studying', [
      ['испит', 'exam', 'examination', 'test'],
      ['оценка', 'mark / grade', 'mark', 'grade'],
      ['учи', 'to study / to learn', 'to study', 'to learn', 'study', 'learn'],
      ['положи', 'to pass (an exam)', 'to pass', 'pass'],
      ['предмет', 'subject / object', 'subject', 'object'],
      ['домашна задача', 'homework'],
    ], [
      ['Утре имам испит по математика.', 'Tomorrow I have a maths exam.', 'I have a maths exam tomorrow.', 'I have a math exam tomorrow.', 'Tomorrow I have a math exam.'],
      ['Доби највисока оценка.', 'She got the top mark.', 'He got the highest grade.', 'She got the highest grade.', 'He got the top mark.'],
      ['Учам секоја вечер по два часа.', 'I study for two hours every evening.', 'Every evening I study for two hours.'],
      ['Го положив испитот!', 'I passed the exam!', 'I have passed the exam!'],
      ['Кој ти е омилениот предмет?', 'What is your favourite subject?', 'Which is your favourite subject?'],
      ['Ја напиша ли домашната задача?', 'Did you do your homework?', 'Have you done your homework?', 'Did you write your homework?'],
    ]),
    L('Courses', [
      ['факултет', 'faculty / university', 'faculty', 'university', 'college'],
      ['предавање', 'lecture'],
      ['професор', 'professor / teacher', 'professor'],
      ['семинар', 'seminar'],
      ['запишува', 'to enrol / to write down', 'to enrol', 'to enroll', 'to sign up', 'to write down'],
      ['стипендија', 'scholarship / grant', 'scholarship', 'grant'],
    ], [
      ['Студирам на Правниот факултет.', 'I study at the Faculty of Law.', 'I study law.', 'I am studying at the Faculty of Law.'],
      ['Предавањето почнува во девет.', 'The lecture starts at nine.', 'The lecture begins at nine.'],
      ['Професорот објаснува многу јасно.', 'The professor explains very clearly.'],
      ['Се запишав на курс по готвење.', 'I signed up for a cooking course.', 'I enrolled on a cooking course.', 'I enrolled in a cooking course.'],
      ['Доби стипендија за студии во странство.', 'She got a scholarship to study abroad.', 'He got a scholarship to study abroad.', 'She got a scholarship for studies abroad.'],
    ]),
    L('Learning a language', [
      ['граматика', 'grammar'],
      ['речник', 'dictionary / vocabulary', 'dictionary', 'vocabulary'],
      ['изговор', 'pronunciation'],
      ['грешка', 'mistake / error', 'mistake', 'error'],
      ['течно', 'fluently'],
      ['превод', 'translation'],
    ], [
      ['Македонската граматика не е многу тешка.', 'Macedonian grammar is not very difficult.', 'Macedonian grammar is not very hard.'],
      ['Барам збор во речникот.', 'I am looking up a word in the dictionary.', 'I am looking for a word in the dictionary.'],
      ['Твојот изговор е одличен.', 'Your pronunciation is excellent.'],
      ['Сите прават грешки, тоа е нормално.', 'Everyone makes mistakes, that is normal.', 'Everybody makes mistakes, it is normal.'],
      ['Би сакал да зборувам течно.', 'I would like to speak fluently.', '~Би сакала да зборувам течно.'],
      ['Преводот не е точен.', 'The translation is not accurate.', 'The translation is not correct.', 'The translation is not exact.'],
    ]),
  ], { title: 'Пред испитот', lines: [
    ['Лука', 'Колку учиш за испитот по граматика?', 'How much are you studying for the grammar exam?'],
    ['Мила', 'Секој ден по три часа. Многу сум нервозна.', 'Three hours every day. I am very nervous.'],
    ['Лука', 'Професорката е строга, но фер.', 'The professor is strict, but fair.'],
    ['Мила', 'Минатата година пола група падна.', 'Last year half the group failed.'],
    ['Лука', 'Ти ќе положиш. Секогаш имаш високи оценки.', 'You will pass. You always get high marks.'],
    ['Мила', 'Се надевам. Ако положам, частам кафе!', 'I hope so. If I pass, the coffee is on me!'],
  ], q: [['How long does Mila study each day?', ['Three hours', 'One hour', 'Five hours']], ['What happened last year?', ['Half the group failed', 'Everyone passed', 'The exam was cancelled']], ['What will Mila do if she passes?', ['Buy coffee', 'Go on holiday', 'Have a party']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Polite requests</h3>
    <p><b>Би сакал да…</b> (I would like to…) and <b>Дали би можеле да…?</b> (Could you…?) are softer than <b>сакам</b> and <b>можете ли</b>.</p>
    <h3>Passive with се</h3>
    <p><b>се</b> makes a general passive: <b>Ова не се враќа.</b> = This cannot be returned (is not taken back). <b>Нарачките се праќаат во понеделник.</b></p>
    <h3>Still not, not yet</h3>
    <p><b>уште не</b> = not yet: <b>Пратката уште не е стигната.</b> <b>веќе не</b> = no longer.</p>`, [
    L('Returning things', [
      ['враќа', 'to return / to give back', 'to return', 'to give back', 'return'],
      ['гаранција', 'guarantee / warranty', 'guarantee', 'warranty'],
      ['замени', 'to exchange / to replace', 'to exchange', 'to replace', 'exchange', 'replace'],
      ['неисправен', 'faulty / defective', 'faulty', 'defective', 'broken'],
      ['каса', 'till / checkout', 'till', 'checkout', 'cash desk', 'cash register'],
      ['потврда', 'receipt / confirmation', 'receipt', 'confirmation'],
    ], [
      ['Сакам да го вратам овој фустан.', 'I would like to return this dress.', 'I want to return this dress.', 'I want to take this dress back.'],
      ['Телефонот има гаранција две години.', 'The phone has a two-year guarantee.', 'The phone has a two-year warranty.', 'The phone comes with a two-year guarantee.'],
      ['Може ли да ги заменам чевлите за поголем број?', 'Can I exchange the shoes for a bigger size?', 'Could I exchange the shoes for a larger size?', 'May I exchange the shoes for a bigger size?'],
      ['Полначот е неисправен.', 'The charger is faulty.', 'The charger is defective.'],
      ['Платете на касата, ве молам.', 'Please pay at the till.', 'Please pay at the checkout.', 'Pay at the till, please.', 'Pay at the checkout, please.'],
      ['Без потврда не можеме да ви ги вратиме парите.', 'Without a receipt we cannot give you your money back.', 'We cannot refund your money without a receipt.', 'Without a receipt we cannot refund the money.'],
    ]),
    L('Making a complaint', [
      ['жалба', 'complaint'],
      ['се жали', 'to complain', 'complain'],
      ['незадоволен', 'dissatisfied / unhappy', 'dissatisfied', 'unhappy', 'not satisfied'],
      ['одговорен', 'responsible / in charge', 'responsible', 'in charge'],
      ['извинување', 'apology'],
      ['директор', 'director / manager', 'director', 'manager', 'head'],
    ], [
      ['Сакам да поднесам жалба.', 'I would like to make a complaint.', 'I want to make a complaint.', 'I want to file a complaint.'],
      ['Гостите се жалат на бучавата.', 'The guests are complaining about the noise.', 'The guests complain about the noise.'],
      ['Многу сум незадоволен од услугата.', 'I am very dissatisfied with the service.', 'I am very unhappy with the service.', '~Многу сум незадоволна од услугата.'],
      ['Кој е одговорен за ова?', 'Who is responsible for this?', 'Who is in charge of this?'],
      ['Очекувам извинување.', 'I expect an apology.'],
      ['Сакам да зборувам со директорот.', 'I would like to speak to the manager.', 'I want to speak to the manager.', 'I want to talk to the director.', 'I would like to speak with the manager.'],
    ]),
    L('Shopping online', [
      ['нарачка', 'order'],
      ['нарача', 'to order', 'order', 'ordered'],
      ['достава', 'delivery'],
      ['кошничка', 'basket / cart', 'basket', 'cart', 'shopping basket'],
      ['попуст', 'discount', 'reduction', 'sale'],
      ['доцнење', 'delay'],
    ], [
      ['Нарачав книги преку интернет.', 'I ordered books online.', 'I have ordered books online.', 'I ordered books on the internet.'],
      ['Нарачката уште не стигна.', 'The order has not arrived yet.', 'The order still has not arrived.'],
      ['Доставата е бесплатна над илјада денари.', 'Delivery is free over a thousand denars.', 'Delivery is free for orders over a thousand denars.'],
      ['Ги ставив чевлите во кошничката.', 'I put the shoes in the basket.', 'I put the shoes in the cart.'],
      ['Денес има попуст од триесет проценти.', 'There is a thirty percent discount today.', 'Today there is a thirty percent discount.', 'Today there is thirty percent off.'],
      ['Се извинуваме за доцнењето.', 'We apologise for the delay.', 'We are sorry for the delay.'],
    ]),
  ], { title: 'Погрешната пратка', lines: [
    ['Оператор', 'Добар ден, како можам да ви помогнам?', 'Good afternoon, how can I help you?'],
    ['Дејан', 'Нарачав црни чевли, а стигнаа црвени.', 'I ordered black shoes, but red ones arrived.'],
    ['Оператор', 'Се извинуваме. Имате ли број на нарачката?', 'We apologise. Do you have the order number?'],
    ['Дејан', 'Да, тоа е четири, пет, осум, два.', 'Yes, it is four, five, eight, two.'],
    ['Оператор', 'Ќе ви ги замениме бесплатно. Курирот ќе дојде утре.', 'We will exchange them free of charge. The courier will come tomorrow.'],
    ['Дејан', 'Благодарам. А дали може и мал попуст?', 'Thank you. And could I also have a small discount?'],
    ['Оператор', 'Добивате десет проценти попуст на следната нарачка.', 'You get ten percent off your next order.'],
  ], q: [['What was wrong with the order?', ['The shoes were the wrong colour', 'The shoes were too small', 'Nothing arrived']], ['When will the courier come?', ['Tomorrow', 'Today', 'Next week']], ['What does Dejan get?', ['Ten percent off the next order', 'His money back', 'A free pair of shoes']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Each other</h3>
    <p><b>се</b> also means “each other”: <b>Се сакаат.</b> = They love each other. <b>Се скаравме.</b> = We had a fight (with each other). <b>Се помиривме.</b> = We made up.</p>
    <h3>Let's</h3>
    <p><b>Ајде да</b> + verb = let's: <b>Ајде да одиме!</b> <b>Ајде</b> alone means “come on”.</p>
    <h3>Sorry</h3>
    <p><b>Извини</b> to a friend, <b>извинете</b> politely. <b>Прости ми</b> = forgive me, for something serious. <b>Ми е жал</b> = I am sorry (I regret it).</p>`, [
    L('Invitations', [
      ['покана', 'invitation'],
      ['покани', 'to invite', 'invite', 'invited'],
      ['забава', 'party'],
      ['гостин', 'guest'],
      ['прифати', 'to accept', 'accept', 'accepted'],
      ['одбие', 'to refuse / to turn down', 'to refuse', 'to turn down', 'refuse', 'decline'],
    ], [
      ['Добив покана за свадба.', 'I got an invitation to a wedding.', 'I received a wedding invitation.', 'I got a wedding invitation.'],
      ['Те канам на мојот роденден.', 'I am inviting you to my birthday.', 'I invite you to my birthday party.', 'I am inviting you to my birthday party.'],
      ['Ќе правиме забава во сабота.', 'We are having a party on Saturday.', 'We will have a party on Saturday.', 'We are throwing a party on Saturday.'],
      ['Колку гости ќе дојдат?', 'How many guests will come?', 'How many guests are coming?'],
      ['Ја прифатив поканата со задоволство.', 'I accepted the invitation with pleasure.', 'I gladly accepted the invitation.'],
      ['Не можев да одбијам.', 'I could not refuse.', 'I could not say no.'],
    ]),
    L('Arguments and apologies', [
      ['кавга', 'quarrel / fight', 'quarrel', 'fight', 'argument'],
      ['се кара', 'to argue / to quarrel', 'to argue', 'to quarrel', 'to fight', 'to tell off'],
      ['прости', 'to forgive / forgive!', 'to forgive', 'forgive'],
      ['извини', 'sorry / excuse me (informal)', 'sorry', 'excuse me'],
      ['вина', 'fault / guilt', 'fault', 'guilt', 'blame'],
      ['се помири', 'to make up / to make peace', 'to make up', 'to make peace', 'to be reconciled'],
    ], [
      ['Вчера имавме голема кавга.', 'Yesterday we had a big fight.', 'We had a big argument yesterday.', 'We had a big quarrel yesterday.', 'Yesterday we had a big argument.'],
      ['Постојано се караат за пари.', 'They constantly argue about money.', 'They are always arguing about money.', 'They keep arguing about money.'],
      ['Прости ми, не сакав да те повредам.', 'Forgive me, I did not mean to hurt you.', 'Forgive me, I did not want to hurt you.'],
      ['Извини, задоцнив.', 'Sorry, I am late.', 'Sorry I am late.', 'Sorry, I was late.'],
      ['Не е твоја вина.', 'It is not your fault.'],
      ['На крајот се помиривме.', 'In the end we made up.', 'We made up in the end.', 'Finally we made up.'],
    ]),
    L('Love', [
      ['љубов', 'love'],
      ['се заљуби', 'to fall in love', 'fell in love', 'fall in love'],
      ['бакне', 'to kiss', 'kiss', 'kissed'],
      ['се сврши', 'to get engaged', 'got engaged', 'get engaged'],
      ['верен', 'faithful / loyal', 'faithful', 'loyal'],
      ['љубоморен', 'jealous'],
    ], [
      ['Тоа беше љубов на прв поглед.', 'It was love at first sight.', 'That was love at first sight.'],
      ['Се заљубив во неа на факултет.', 'I fell in love with her at university.', 'I fell in love with her at college.'],
      ['Ме бакна пред сите.', 'He kissed me in front of everyone.', 'She kissed me in front of everyone.'],
      ['Ана и Никола се свршија.', 'Ana and Nikola got engaged.', 'Ana and Nikola have got engaged.'],
      ['Кучето е многу верно.', 'The dog is very loyal.', 'The dog is very faithful.'],
      ['Мојот дечко е малку љубоморен.', 'My boyfriend is a bit jealous.', 'My boyfriend is a little jealous.', 'My boyfriend is slightly jealous.'],
    ]),
  ], { title: 'Помирување', lines: [
    ['Катерина', 'Зошто не ми се јави вчера?', 'Why did you not call me yesterday?'],
    ['Филип', 'Извини, работев до доцна.', 'Sorry, I was working until late.'],
    ['Катерина', 'Секогаш работиш до доцна! Јас те чекав два часа.', 'You always work until late! I waited for you for two hours.'],
    ['Филип', 'Знам, моја вина е. Прости ми.', 'I know, it is my fault. Forgive me.'],
    ['Катерина', 'Добро, но вечерва ти готвиш.', 'All right, but tonight you are cooking.'],
    ['Филип', 'Договорено. И ќе купам цвеќе.', 'Deal. And I will buy flowers.'],
  ], q: [['Why did Filip not call?', ['He was working late', 'He was ill', 'His phone was broken']], ['How long did Katerina wait?', ['Two hours', 'One hour', 'All night']], ['What will Filip do tonight?', ['Cook', 'Work late', 'Go to a party']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>Already, just</h3>
    <p><b>веќе</b> = already: <b>Веќе го прочитав.</b> <b>штотуку</b> = just now: <b>Штотуку почна претставата.</b></p>
    <h3>Whose? Чиј</h3>
    <p><b>чиј, чија, чие, чии</b> = whose: <b>Чија е оваа слика?</b> It agrees with the thing owned.</p>
    <h3>One of…</h3>
    <p><b>еден од најдобрите писатели</b> = one of the best writers; <b>една од најубавите песни</b>.</p>`, [
    L('Film and theatre', [
      ['театар', 'theatre', 'theater'],
      ['претстава', 'play / performance / show', 'play', 'performance', 'show'],
      ['актер', 'actor'],
      ['режисер', 'director (film, theatre)', 'director'],
      ['сцена', 'stage / scene', 'stage', 'scene'],
      ['публика', 'audience', 'the public'],
    ], [
      ['Вечерва одиме во театар.', 'Tonight we are going to the theatre.', 'We are going to the theatre tonight.', 'This evening we are going to the theatre.'],
      ['Претставата трае два часа.', 'The play lasts two hours.', 'The performance lasts two hours.', 'The show lasts two hours.'],
      ['Тој е најпознатиот македонски актер.', 'He is the most famous Macedonian actor.', 'He is the best-known Macedonian actor.'],
      ['Режисерот е млад и талентиран.', 'The director is young and talented.'],
      ['Актерите излегоа на сцената.', 'The actors came out onto the stage.', 'The actors came onto the stage.', 'The actors went out on stage.'],
      ['Публиката ракоплескаше десет минути.', 'The audience applauded for ten minutes.', 'The audience clapped for ten minutes.'],
    ]),
    L('Books', [
      ['роман', 'novel'],
      ['писател', 'writer / author', 'writer', 'author'],
      ['поглавје', 'chapter'],
      ['библиотека', 'library'],
      ['поезија', 'poetry'],
      ['раскажува', 'to tell (a story) / to narrate', 'to tell', 'to narrate', 'tell'],
    ], [
      ['Читам роман од еден млад македонски писател.', 'I am reading a novel by a young Macedonian writer.', 'I am reading a novel by a young Macedonian author.'],
      ['Кој е твојот омилен писател?', 'Who is your favourite writer?', 'Who is your favourite author?'],
      ['Ми остануваат уште две поглавја.', 'I have two more chapters to go.', 'I have two chapters left.', 'Two more chapters to go.'],
      ['Книгата ја зедов од библиотеката.', 'I borrowed the book from the library.', 'I got the book from the library.', 'I took the book from the library.'],
      ['Коста Рацин пишувал поезија.', 'Kosta Racin wrote poetry.'],
      ['Романот раскажува за едно семејство во војната.', 'The novel is about a family in the war.', 'The novel tells the story of a family in the war.', 'The novel tells of a family during the war.'],
    ]),
    L('Music and art', [
      ['концерт', 'concert'],
      ['песна', 'song / poem', 'song', 'poem'],
      ['изложба', 'exhibition'],
      ['слика', 'picture / painting', 'picture', 'painting', 'photo'],
      ['уметник', 'artist'],
      ['галерија', 'gallery'],
    ], [
      ['Билетите за концертот се распродадени.', 'The tickets for the concert are sold out.', 'The concert tickets are sold out.', 'The concert is sold out.'],
      ['Оваа песна ме потсетува на детството.', 'This song reminds me of my childhood.', 'This song reminds me of childhood.'],
      ['Изложбата е отворена до крајот на месецот.', 'The exhibition is open until the end of the month.'],
      ['Чија е оваа слика?', 'Whose painting is this?', 'Whose picture is this?', 'Who painted this picture?'],
      ['Уметникот живее и работи во Битола.', 'The artist lives and works in Bitola.'],
      ['Галеријата е бесплатна во недела.', 'The gallery is free on Sundays.', 'The gallery is free on Sunday.', 'Entry to the gallery is free on Sundays.'],
    ]),
  ], { title: 'Вечер во театарот', lines: [
    ['Јана', 'Како ти се допадна претставата?', 'How did you like the play?'],
    ['Бојан', 'Актерите беа одлични, особено главната актерка.', 'The actors were excellent, especially the lead actress.'],
    ['Јана', 'Мене ми беше малку долга. Три часа!', 'For me it was a bit long. Three hours!'],
    ['Бојан', 'Да, но публиката беше воодушевена.', 'Yes, but the audience was thrilled.'],
    ['Јана', 'Режисерот е многу млад, нели?', 'The director is very young, right?'],
    ['Бојан', 'Има само дваесет и осум години. Ова му е прва претстава.', 'He is only twenty-eight. This is his first play.'],
  ], q: [['What did Bojan like most?', ['The lead actress', 'The music', 'The stage']], ['What did Jana think of the play?', ['It was a bit long', 'It was boring', 'It was too short']], ['How old is the director?', ['Twenty-eight', 'Thirty-eight', 'Eighteen']]] }),
);

C.units.push(
  U('Community', 'Volunteering, your town and rules', `
    <h3>It is allowed, it is forbidden</h3>
    <p>Neuter forms describe rules: <b>Забрането е пушење.</b> = Smoking is forbidden. <b>Дозволено е паркирање.</b> <b>Не смее</b> = must not: <b>Тука не смееш да паркираш.</b></p>
    <h3>Each other and together</h3>
    <p><b>заедно</b> = together, <b>си помагаме</b> = we help each other. <b>си</b> is “each other” with verbs that take “to”: <b>си пишуваме</b> (we write to each other).</p>
    <h3>Made of -ење</h3>
    <p>Nouns from verbs are common on signs and in rules: <b>пушење</b> (smoking), <b>паркирање</b> (parking), <b>фрлање</b> (throwing).</p>`, [
    L('Volunteering', [
      ['волонтер', 'volunteer'],
      ['помага', 'to help', 'help'],
      ['организација', 'organisation', 'organization'],
      ['донира', 'to donate', 'donate'],
      ['хуманитарен', 'charitable / humanitarian', 'charitable', 'humanitarian', 'charity'],
      ['акција', 'campaign / drive / action', 'campaign', 'drive', 'action'],
    ], [
      ['Во сабота работам како волонтер во Црвениот крст.', 'On Saturdays I work as a volunteer at the Red Cross.', 'I volunteer at the Red Cross on Saturdays.', 'On Saturday I work as a volunteer at the Red Cross.'],
      ['Помагаме на постарите луѓе во населбата.', 'We help the elderly people in the neighbourhood.', 'We help older people in the neighbourhood.', 'We help the old people in our neighbourhood.'],
      ['Организацијата собира облека за децата.', 'The organisation collects clothes for the children.', 'The organisation is collecting clothes for children.'],
      ['Секоја година донираме крв.', 'Every year we donate blood.', 'We donate blood every year.', 'We give blood every year.'],
      ['Ова е хуманитарен концерт.', 'This is a charity concert.', 'It is a charity concert.', 'This is a benefit concert.'],
      ['Утре има акција за чистење на паркот.', 'Tomorrow there is a campaign to clean the park.', 'There is a park clean-up tomorrow.', 'Tomorrow there is a clean-up of the park.'],
    ]),
    L('Your town', [
      ['општина', 'municipality / council', 'municipality', 'council', 'town hall'],
      ['градоначалник', 'mayor'],
      ['жител', 'resident / inhabitant', 'resident', 'inhabitant'],
      ['населба', 'neighbourhood / settlement', 'neighbourhood', 'settlement', 'district'],
      ['игралиште', 'playground / sports ground', 'playground', 'sports ground', 'pitch'],
      ['тротоар', 'pavement / sidewalk', 'pavement', 'sidewalk'],
    ], [
      ['Општината ќе изгради нов парк.', 'The municipality will build a new park.', 'The council will build a new park.', 'The municipality is going to build a new park.'],
      ['Градоначалникот се сретна со жителите.', 'The mayor met the residents.', 'The mayor met with the residents.'],
      ['Нашата населба е мирна и зелена.', 'Our neighbourhood is quiet and green.', 'Our neighbourhood is peaceful and green.'],
      ['Децата играат на игралиштето зад зградата.', 'The children play in the playground behind the building.', 'The children are playing in the playground behind the building.', 'The kids play on the playground behind the building.'],
      ['Автомобилите паркираат на тротоарот.', 'Cars park on the pavement.', 'The cars park on the pavement.', 'Cars park on the sidewalk.'],
    ]),
    L('Rules and laws', [
      ['правило', 'rule'],
      ['закон', 'law', 'act'],
      ['забрането', 'forbidden / not allowed', 'forbidden', 'not allowed', 'prohibited', 'banned'],
      ['дозволено', 'allowed / permitted', 'allowed', 'permitted'],
      ['казна', 'fine / punishment', 'fine', 'punishment', 'penalty'],
      ['полиција', 'police'],
    ], [
      ['Секој клуб има свои правила.', 'Every club has its own rules.'],
      ['Новиот закон важи од јануари.', 'The new law applies from January.', 'The new law is in force from January.', 'The new law takes effect in January.'],
      ['Забрането е пушење во рестораните.', 'Smoking is forbidden in restaurants.', 'Smoking is not allowed in restaurants.', 'Smoking is banned in restaurants.', '=Пушење е забрането во рестораните.'],
      ['Дали е дозволено да се влезе со куче?', 'Is it allowed to come in with a dog?', 'Are dogs allowed in?', 'Is it permitted to enter with a dog?'],
      ['Платив казна за паркирање.', 'I paid a parking fine.', 'I paid a fine for parking.', 'I got a parking fine and paid it.'],
      ['Повикајте полиција!', 'Call the police!'],
    ]),
  ], { title: 'Акција во населбата', lines: [
    ['Марија', 'Во сабота има акција за чистење на паркот. Ќе дојдеш?', 'On Saturday there is a clean-up in the park. Will you come?'],
    ['Горан', 'Кој ја организира?', 'Who is organising it?'],
    ['Марија', 'Една организација од нашата населба, со помош од општината.', 'An organisation from our neighbourhood, with help from the municipality.'],
    ['Горан', 'Добро. Што треба да понесам?', 'All right. What should I bring?'],
    ['Марија', 'Ракавици и добра волја. Општината ќе донесе вреќи.', 'Gloves and good will. The municipality will bring bags.'],
    ['Горан', 'Ќе дојдам со децата. Можат да помагаат и тие.', 'I will come with the children. They can help too.'],
  ], q: [['What is happening on Saturday?', ['A park clean-up', 'A concert', 'A football match']], ['What should Goran bring?', ['Gloves', 'Bags', 'Food']], ['Who will Goran bring?', ['His children', 'His neighbour', 'His mother']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>If: ако</h3>
    <p><b>ако</b> + present for a real possibility: <b>Ако заштедам, ќе купам автомобил.</b> = If I save, I will buy a car. The future goes in the other half only.</p>
    <h3>Lend and borrow</h3>
    <p><b>позајми</b> covers both: <b>Ми позајми сто евра.</b> = He lent me a hundred euros. <b>Позајмив од него.</b> = I borrowed from him.</p>
    <h3>Owe</h3>
    <p><b>Ти должам педесет денари.</b> = I owe you fifty denars. <b>Колку ти должам?</b> = How much do I owe you?</p>`, [
    L('Saving', [
      ['заштеда', 'savings / saving', 'savings', 'saving'],
      ['буџет', 'budget'],
      ['трошок', 'expense / cost', 'expense', 'cost'],
      ['троши', 'to spend', 'spend'],
      ['паричник', 'wallet / purse', 'wallet', 'purse'],
      ['касичка', 'piggy bank / money box', 'piggy bank', 'money box'],
    ], [
      ['Сите наши заштеди се во банка.', 'All our savings are in the bank.', 'All of our savings are in the bank.'],
      ['Месечниот буџет ни е многу мал.', 'Our monthly budget is very small.', 'Our monthly budget is very tight.'],
      ['Трошоците за храна растат.', 'Food costs are rising.', 'The cost of food is going up.', 'Food expenses are rising.'],
      ['Трошам премногу пари на облека.', 'I spend too much money on clothes.'],
      ['Го изгубив паричникот во автобусот.', 'I lost my wallet on the bus.', 'I lost the wallet on the bus.', 'I lost my purse on the bus.'],
      ['Детето штеди во касичка.', 'The child saves in a piggy bank.', 'The child is saving in a piggy bank.'],
    ]),
    L('Prices and income', [
      ['цена', 'price'],
      ['поскапува', 'to get more expensive / to go up (in price)', 'to get more expensive', 'to go up', 'to rise'],
      ['приход', 'income / revenue', 'income', 'revenue'],
      ['данок', 'tax'],
      ['пензија', 'pension / retirement', 'pension', 'retirement'],
      ['просечен', 'average'],
    ], [
      ['Цените на станови се многу високи.', 'Flat prices are very high.', 'The prices of flats are very high.', 'Apartment prices are very high.'],
      ['Сѐ поскапува, а платите не растат.', 'Everything is getting more expensive, but wages are not going up.', 'Everything is getting more expensive, and salaries are not rising.', 'Prices are going up, but wages are not.'],
      ['Нашиот приход е доволен за живот.', 'Our income is enough to live on.', 'Our income is enough for living.'],
      ['Колку данок плаќаш?', 'How much tax do you pay?'],
      ['Баба ми живее од мала пензија.', 'My grandmother lives on a small pension.', 'My grandma lives on a small pension.'],
      ['Која е просечната плата во Македонија?', 'What is the average salary in Macedonia?', 'What is the average wage in Macedonia?'],
    ]),
    L('Lending and paying', [
      ['позајми', 'to lend / to borrow', 'to lend', 'to borrow', 'lend', 'borrow'],
      ['должи', 'to owe', 'owe'],
      ['долг', 'debt'],
      ['рата', 'instalment', 'installment', 'payment'],
      ['плаќање', 'payment / paying', 'payment', 'paying'],
      ['камата', 'interest (on money)', 'interest'],
    ], [
      ['Можеш ли да ми позајмиш сто денари?', 'Can you lend me a hundred denars?', 'Could you lend me a hundred denars?', 'Can I borrow a hundred denars?'],
      ['Колку ти должам?', 'How much do I owe you?'],
      ['Конечно го вративме долгот.', 'We have finally paid off the debt.', 'We finally paid back the debt.', 'We finally paid off the debt.'],
      ['Телевизорот го купив на дванаесет рати.', 'I bought the television in twelve instalments.', 'I bought the TV in twelve installments.', 'I bought the TV in twelve monthly payments.'],
      ['Плаќањето е можно и со картичка.', 'Payment by card is also possible.', 'You can also pay by card.', 'It is also possible to pay by card.'],
      ['Каматата на кредитот е висока.', 'The interest on the loan is high.', 'The loan interest rate is high.', 'The interest on the credit is high.'],
    ]),
  ], { title: 'Позајмица', lines: [
    ['Александар', 'Стефане, можеш ли да ми позајмиш илјада денари?', 'Stefan, can you lend me a thousand denars?'],
    ['Стефан', 'Пак? Уште ми должиш од минатиот месец.', 'Again? You still owe me from last month.'],
    ['Александар', 'Знам, знам. Ќе ти вратам сѐ кога ќе добијам плата.', 'I know, I know. I will pay you everything back when I get my salary.'],
    ['Стефан', 'А на што ги трошиш парите?', 'And what do you spend your money on?'],
    ['Александар', 'Киријата се зголеми, а и сметките се високи.', 'The rent has gone up, and the bills are high too.'],
    ['Стефан', 'Добро, еве ти. Но треба да направиш буџет!', 'All right, here you are. But you need to make a budget!'],
  ], q: [['How much does Aleksandar want to borrow?', ['A thousand denars', 'A hundred denars', 'Ten thousand denars']], ['When will he pay it back?', ['When he gets his salary', 'Tomorrow', 'Next year']], ['What advice does Stefan give?', ['Make a budget', 'Find a new flat', 'Ask the bank']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>If I were: кога би</h3>
    <p>For unreal wishes use <b>кога би</b> or <b>ако би</b> + the л-form, and <b>би</b> in the other half: <b>Кога би имал пари, би патувал.</b> = If I had money, I would travel.</p>
    <h3>Wishing</h3>
    <p><b>Би сакал да…</b> = I would like to… <b>Се надевам дека…</b> = I hope that… <b>Да беше…</b> = If only it were…</p>
    <h3>Dreaming</h3>
    <p><b>сон</b> is both a dream and sleep; <b>сонува</b> = to dream: <b>Сонувам да живеам покрај море.</b></p>`, [
    L('Wishes', [
      ['желба', 'wish / desire', 'wish', 'desire'],
      ['посакува', 'to wish', 'wish'],
      ['сон', 'dream / sleep', 'dream', 'sleep'],
      ['сонува', 'to dream', 'dream'],
      ['се надева', 'to hope', 'hope'],
      ['среќа', 'luck / happiness', 'luck', 'happiness', 'good luck'],
    ], [
      ['Која е твојата најголема желба?', 'What is your greatest wish?', 'What is your biggest wish?'],
      ['Ти посакувам сѐ најдобро.', 'I wish you all the best.'],
      ['Мојот сон е да имам куќа на село.', 'My dream is to have a house in the countryside.', 'My dream is to have a house in a village.'],
      ['Сонувам да патувам низ светот.', 'I dream of travelling around the world.', 'I dream of travelling the world.'],
      ['Се надевам дека ќе се видиме наскоро.', 'I hope we will see each other soon.', 'I hope that we will see each other soon.', 'I hope to see you soon.'],
      ['Среќа на испитот!', 'Good luck in the exam!', 'Good luck with the exam!', 'Good luck on the exam!'],
    ]),
    L('What would you do?', [
      ['би', 'would'],
      ['ако', 'if'],
      ['доколку', 'if / in case', 'in case', 'provided that'],
      ['лото', 'lottery', 'lotto'],
      ['добие', 'to get / to win / to receive', 'to get', 'to win', 'to receive', 'get'],
      ['свет', 'world'],
    ], [
      ['Што би направил да добиеш на лото?', 'What would you do if you won the lottery?', '~Што би направила да добиеш на лото?'],
      ['Би купил куќа покрај езерото.', 'I would buy a house by the lake.', '~Би купила куќа покрај езерото.'],
      ['Ако имам време, ќе ти помогнам.', 'If I have time, I will help you.'],
      ['Доколку имате прашања, јавете се.', 'If you have any questions, call us.', 'If you have questions, please call.', 'In case you have questions, call us.'],
      ['Кога би можел, би живеел во друг свет.', 'If I could, I would live in another world.', '~Кога би можела, би живеела во друг свет.'],
    ]),
    L('The future', [
      ['иднина', 'future'],
      ['цел', 'goal / aim', 'goal', 'aim', 'target'],
      ['успех', 'success'],
      ['планира', 'to plan', 'plan'],
      ['оствари', 'to achieve / to make come true', 'to achieve', 'to realise', 'to make come true', 'achieve'],
      ['кариера', 'career'],
    ], [
      ['Никој не ја знае иднината.', 'Nobody knows the future.', 'No one knows the future.'],
      ['Мојата цел е да научам три јазици.', 'My goal is to learn three languages.', 'My aim is to learn three languages.'],
      ['Ти посакувам многу успех.', 'I wish you lots of success.', 'I wish you every success.', 'I wish you much success.', 'I wish you a lot of success.'],
      ['Планираме да имаме деца.', 'We are planning to have children.', 'We plan to have children.'],
      ['Конечно го остварив својот сон.', 'I have finally made my dream come true.', 'I finally achieved my dream.', 'I finally realised my dream.'],
      ['Таа мисли само на кариерата.', 'She thinks only about her career.', 'She only thinks about her career.', 'She thinks of nothing but her career.'],
    ]),
  ], { title: 'Лото', lines: [
    ['Ристо', 'Замисли да добиеме на лото. Што би направила?', 'Imagine we won the lottery. What would you do?'],
    ['Весна', 'Прво би ги вратила сите долгови.', 'First I would pay back all the debts.'],
    ['Ристо', 'Тоа е досадно! А потоа?', 'That is boring! And then?'],
    ['Весна', 'Потоа би купила мала куќа покрај Преспанското Езеро.', 'Then I would buy a small house by Lake Prespa.'],
    ['Ристо', 'Јас би патувал низ целиот свет.', 'I would travel around the whole world.'],
    ['Весна', 'Добро, ама прво треба да купиш билет за лото.', 'Fine, but first you need to buy a lottery ticket.'],
  ], q: [['What would Vesna do first?', ['Pay back the debts', 'Travel the world', 'Buy a car']], ['Where would she buy a house?', ['By Lake Prespa', 'In Skopje', 'By the sea']], ['What is the problem?', ['Risto has no lottery ticket', 'They have no house', 'Vesna does not like travelling']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>Telling what you did not see</h3>
    <p>For things you only heard about, Macedonian uses the л-form without <b>сум</b> for “he, she, they”: <b>Тој паднал.</b> = He fell (I was told). <b>Тој падна</b> = He fell (I saw it, or I am sure).</p>
    <h3>Said, asked</h3>
    <p><b>рече дека…</b> = said that…; <b>праша дали…</b> = asked whether… The tense of what was said stays: <b>Рече дека е уморна.</b> = She said she was tired.</p>
    <h3>Suddenly</h3>
    <p><b>одеднаш</b> = suddenly, <b>случајно</b> = by chance, <b>за среќа</b> = luckily, <b>за жал</b> = unfortunately.</p>`, [
    L('Accidents', [
      ['несреќа', 'accident / misfortune', 'accident', 'misfortune', 'crash'],
      ['падне', 'to fall', 'fall', 'fell'],
      ['повреди', 'to injure / to hurt', 'to injure', 'to hurt', 'injure'],
      ['брза помош', 'ambulance', 'emergency service'],
      ['удри', 'to hit / to strike', 'to hit', 'to strike', 'hit'],
      ['сообраќај', 'traffic'],
    ], [
      ['На автопатот имаше сообраќајна несреќа.', 'There was a traffic accident on the motorway.', 'There was a car accident on the motorway.', 'There was a crash on the highway.'],
      ['Паднав од велосипед.', 'I fell off a bike.', 'I fell off my bike.', 'I fell off a bicycle.'],
      ['Си ја повреди ногата.', 'He hurt his leg.', 'She hurt her leg.', 'He injured his leg.', 'She injured her foot.'],
      ['Повикајте брза помош!', 'Call an ambulance!'],
      ['Еден автомобил го удри мојот.', 'A car hit mine.', 'A car crashed into mine.', 'Another car hit mine.'],
      ['Сообраќајот наутро е страшен.', 'The traffic in the morning is terrible.', 'Morning traffic is terrible.'],
    ]),
    L('Surprises', [
      ['изненадување', 'surprise'],
      ['неочекувано', 'unexpectedly'],
      ['одеднаш', 'suddenly / all of a sudden', 'suddenly', 'all of a sudden'],
      ['чудно', 'strange / strangely', 'strange', 'odd', 'weird'],
      ['случајно', 'by chance / by accident', 'by chance', 'by accident', 'accidentally'],
      ['верува', 'to believe', 'believe'],
    ], [
      ['Какво изненадување!', 'What a surprise!'],
      ['Тој дојде неочекувано.', 'He came unexpectedly.', 'He arrived unexpectedly.'],
      ['Одеднаш светлото се изгасна.', 'Suddenly the light went out.', 'All of a sudden the light went out.', 'Suddenly the lights went out.'],
      ['Чудно, вратата е отворена.', 'Strange, the door is open.', 'That is strange, the door is open.', 'Odd, the door is open.'],
      ['Случајно го сретнав на улица.', 'I met him by chance in the street.', 'I ran into him in the street.', 'I bumped into him in the street.'],
      ['Не можам да верувам!', 'I cannot believe it!'],
    ]),
    L('What people said', [
      ['вели', 'to say / (he, she) says', 'to say', 'says'],
      ['рече', '(he, she) said / to say (once)', 'said'],
      ['праша', '(he, she) asked / to ask', 'asked', 'to ask'],
      ['одговори', 'to answer / to reply', 'to answer', 'to reply', 'answered'],
      ['објасни', 'to explain', 'explain', 'explained'],
      ['тврди', 'to claim / to insist', 'to claim', 'to insist', 'claim'],
    ], [
      ['Таа вели дека нема време.', 'She says she has no time.', 'She says that she does not have time.', 'She says she does not have time.'],
      ['Рече дека ќе дојде подоцна.', 'He said he would come later.', 'She said she would come later.', 'He said that he would come later.'],
      ['Ме праша дали сум слободна.', 'He asked me if I was free.', 'He asked me whether I was free.', 'She asked me if I was free.'],
      ['Никој не одговори на прашањето.', 'Nobody answered the question.', 'No one answered the question.'],
      ['Ми објасни како да стигнам.', 'He explained to me how to get there.', 'She explained how to get there.', 'He told me how to get there.'],
      ['Тој тврди дека не бил таму.', 'He claims that he was not there.', 'He claims he was not there.', 'He insists he was not there.'],
    ]),
  ], { title: 'Што се случило?', lines: [
    ['Сосетка', 'Слушнавте ли? Синот на Мирјана паднал со велосипед.', "Did you hear? Mirjana's son fell off his bike."],
    ['Тодор', 'Не! Се повредил ли?', 'No! Did he get hurt?'],
    ['Сосетка', 'Велат дека си ја скршил раката. Дошла и брза помош.', 'They say he broke his arm. An ambulance came too.'],
    ['Тодор', 'Кој ти кажа?', 'Who told you?'],
    ['Сосетка', 'Мирјана самата. Рече дека сега е добро и е дома.', 'Mirjana herself. She said he is fine now and at home.'],
    ['Тодор', 'За среќа! Ќе му однесам една играчка.', 'Thank goodness! I will take him a toy.'],
  ], q: [['What happened to the boy?', ['He fell off his bike', 'He was hit by a car', 'He fell down the stairs']], ['What did he break?', ['His arm', 'His leg', 'His bike']], ['Who told the neighbour?', ['Mirjana', 'The doctor', 'Todor']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>You should</h3>
    <p><b>Треба да</b> = you should; <b>би требало да</b> is softer: <b>Би требало повеќе да спиеш.</b> <b>Подобро е да…</b> = it is better to…</p>
    <h3>If I were you</h3>
    <p><b>На твое место, би…</b> = In your place, I would… <b>Јас на твое место не би одел.</b></p>
    <h3>Try!</h3>
    <p><b>Обиди се!</b> = Try! <b>Опушти се!</b> = Relax! <b>Не грижи се!</b> = Don't worry! Reflexive verbs keep <b>се</b> after the command.</p>`, [
    L('Giving advice', [
      ['совет', 'advice / piece of advice', 'advice', 'tip'],
      ['советува', 'to advise', 'advise'],
      ['препорачува', 'to recommend', 'recommend'],
      ['би требало', 'ought to / should', 'ought to', 'should'],
      ['на твое место', 'in your place / if I were you', 'in your place', 'if I were you'],
      ['обидува', 'to try', 'try', 'to attempt'],
    ], [
      ['Можеш ли да ми дадеш совет?', 'Can you give me some advice?', 'Could you give me some advice?', 'Can you give me advice?'],
      ['Лекарот ме советуваше да не пушам.', 'The doctor advised me not to smoke.'],
      ['Ти препорачувам да го прочиташ овој роман.', 'I recommend that you read this novel.', 'I recommend you read this novel.', 'I recommend reading this novel.'],
      ['Би требало повеќе да се одмораш.', 'You ought to rest more.', 'You should rest more.', 'You should get more rest.'],
      ['На твое место, би ја прифатил работата.', 'If I were you, I would accept the job.', 'In your place, I would take the job.', 'If I were you, I would take the job.', '~На твое место, би ја прифатила работата.'],
      ['Обиди се уште еднаш.', 'Try once more.', 'Try again.', 'Try one more time.'],
    ]),
    L('Stress and problems', [
      ['стрес', 'stress'],
      ['притисок', 'pressure'],
      ['се грижи', 'to worry / to take care of', 'to worry', 'to take care of', 'worry'],
      ['се опушта', 'to relax', 'relax'],
      ['решение', 'solution / decision', 'solution', 'decision'],
      ['тешко', 'hard / difficult (it is hard)', 'hard', 'difficult'],
    ], [
      ['Имам многу стрес на работа.', 'I have a lot of stress at work.', 'I am very stressed at work.', 'I am under a lot of stress at work.'],
      ['Сите сме под голем притисок.', 'We are all under a lot of pressure.', 'We are all under great pressure.'],
      ['Не грижи се, сѐ ќе биде добро.', 'Do not worry, everything will be fine.', 'Do not worry, everything will be all right.', 'Do not worry, it will all be fine.'],
      ['Се опуштам со музика и долги прошетки.', 'I relax with music and long walks.'],
      ['За секој проблем има решение.', 'There is a solution to every problem.', 'Every problem has a solution.', 'For every problem there is a solution.'],
      ['Знам дека ти е тешко.', 'I know it is hard for you.', 'I know that it is hard for you.', 'I know it is difficult for you.'],
    ]),
    L('Recommendations', [
      ['вреди', 'to be worth it', 'be worth', 'worth', 'to be worth'],
      ['задолжително', 'definitely / without fail / compulsory', 'definitely', 'without fail', 'compulsory', 'mandatory'],
      ['пропушти', 'to miss (an opportunity)', 'to miss', 'miss'],
      ['посети', 'to visit', 'visit'],
      ['знаменитост', 'sight / landmark', 'sight', 'landmark', 'attraction'],
      ['водич', 'guide / guidebook', 'guide', 'guidebook'],
    ], [
      ['Вреди да ја видиш Матка.', 'Matka is worth seeing.', 'It is worth seeing Matka.', 'Matka is worth a visit.'],
      ['Задолжително пробај го ајварот на баба ми.', "You must try my grandmother's ajvar.", "Definitely try my grandma's ajvar.", "Be sure to try my grandmother's ajvar."],
      ['Не смееш да го пропуштиш концертот.', 'You must not miss the concert.', 'You cannot miss the concert.'],
      ['Минатото лето го посетивме манастирот Свети Наум.', 'Last summer we visited the monastery of Saint Naum.', 'Last summer we visited the Saint Naum monastery.', 'Last summer we visited Saint Naum monastery.'],
      ['Кои се главните знаменитости во Битола?', 'What are the main sights in Bitola?', 'What are the main landmarks in Bitola?'],
      ['Најдовме одличен водич на интернет.', 'We found an excellent guide online.', 'We found an excellent guide on the internet.', 'We found a great guide online.'],
    ]),
  ], { title: 'Совет од пријателка', lines: [
    ['Сара', 'Не знам што да правам. Добив понуда за работа во Германија.', 'I do not know what to do. I got a job offer in Germany.'],
    ['Ивана', 'Тоа е одлично! Зошто си загрижена?', 'That is excellent! Why are you worried?'],
    ['Сара', 'Тука ми се семејството и пријателите. Ќе ми биде тешко.', 'My family and friends are here. It will be hard for me.'],
    ['Ивана', 'На твое место, би ја прифатила. Таква шанса не се пропушта.', 'If I were you, I would accept it. You do not miss a chance like that.'],
    ['Сара', 'А ако не успеам?', 'And what if I do not succeed?'],
    ['Ивана', 'Секогаш можеш да се вратиш. Обиди се барем една година.', 'You can always come back. Try it for at least a year.'],
    ['Сара', 'Можеби си во право. Благодарам за советот.', 'Maybe you are right. Thank you for the advice.'],
  ], q: [['Where is the job offer?', ['In Germany', 'In Skopje', 'In England']], ['Why is Sarah worried?', ['Her family and friends are here', 'The pay is low', 'She does not speak German']], ['What does Ivana advise?', ['To try it for at least a year', 'To refuse the offer', 'To ask her boss']]] }),
);
Object.assign(C.gloss, {
  'киријата': 'the rent', 'изнајмуваме': '(we) rent', 'сопственикот': 'the landlord / the owner', 'кирии': 'rents (months of rent)', 'потпишавме': '(we) signed', 'договорот': 'the contract',
  'станот': 'the flat', 'целосно': 'fully / completely', 'покривот': 'the roof', 'греењето': 'the heating', 'соседот': 'the neighbour', 'голема': 'big / great (f.)', 'расипа': 'broke down (се расипа)',
  'машината': 'the machine', 'перење': 'washing', 'селидбата': 'the move', 'следната': 'next (the, f.)', 'спакувано': 'packed (имаме спакувано = we have packed)', 'кутии': 'boxes',
  'изнајмиме': '(we) rent / hire (once)', 'вселивме': '(we) moved in', 'новиот': 'the new', 'минатиот': 'last (the, m.)', 'ормарот': 'the wardrobe', 'влезе': 'go in / get in', 'низ': 'through / around',
  'вратата': 'the door', 'математика': 'mathematics / maths', 'доби': '(he, she) got', 'највисока': 'highest (f.)', 'учам': '(I) study / learn', 'положив': '(I) passed', 'испитот': 'the exam',
  'омилениот': 'the favourite', 'напиша': '(you) wrote / (he, she) wrote', 'домашната': 'the home (adj.) (домашна задача = homework)', 'студирам': '(I) study (at university)', 'правниот': 'the law (adj.)',
  'предавањето': 'the lecture', 'професорот': 'the professor', 'објаснува': '(he, she) explains', 'јасно': 'clearly', 'запишав': '(I) enrolled (се запишав)', 'готвење': 'cooking',
  'студии': 'studies', 'странство': 'abroad (во странство)', 'македонската': 'the Macedonian (f.)', 'тешка': 'difficult / heavy (f.)', 'речникот': 'the dictionary', 'одличен': 'excellent',
  'сите': 'everyone / all', 'прават': '(they) make / do', 'грешки': 'mistakes', 'нормално': 'normal / normally', 'сакал': 'liked / wanted (би сакал = I would like)', 'преводот': 'the translation', 'точен': 'accurate / correct',
  'вратам': '(I) return / give back', 'заменам': '(I) exchange', 'чевлите': 'the shoes', 'поголем': 'bigger', 'полначот': 'the charger', 'платете': 'pay! (polite)', 'касата': 'the till',
  'ве': 'you (object, polite / plural)', 'можеме': '(we) can', 'вратиме': '(we) give back', 'парите': 'the money', 'поднесам': '(I) submit / file', 'гостите': 'the guests', 'жалат': '(they) complain (се жалат)',
  'бучавата': 'the noise', 'услугата': 'the service', 'очекувам': '(I) expect', 'директорот': 'the manager / the director', 'нарачав': '(I) ordered', 'книги': 'books', 'преку': 'through / via / over',
  'нарачката': 'the order', 'стигна': 'arrived', 'доставата': 'the delivery', 'бесплатна': 'free of charge (f.)', 'над': 'over / above', 'илјада': 'a thousand', 'ставив': '(I) put',
  'кошничката': 'the basket', 'триесет': 'thirty', 'проценти': 'percent', 'извинуваме': '(we) apologise (се извинуваме)', 'доцнењето': 'the delay', 'добив': '(I) got / received',
  'канам': '(I) invite', 'правиме': '(we) make / do', 'гости': 'guests', 'дојдат': '(they) come', 'прифатив': '(I) accepted', 'поканата': 'the invitation', 'задоволство': 'pleasure',
  'можев': '(I) could', 'одбијам': '(I) refuse', 'имавме': '(we) had', 'постојано': 'constantly / all the time', 'караат': '(they) argue (се караат)', 'сакав': '(I) wanted / meant',
  'повредам': '(I) hurt', 'задоцнив': '(I) was late', 'твоја': 'your (f.)', 'крајот': 'the end', 'помиривме': '(we) made up (се помиривме)', 'прв': 'first', 'поглед': 'look / glance / sight',
  'заљубив': '(I) fell in love (се заљубив)', 'неа': 'her', 'бакна': 'kissed', 'свршија': 'got engaged (се свршија)', 'верно': 'loyal / faithful (n.)', 'дечко': 'boyfriend / lad',
  'претставата': 'the play', 'трае': '(it) lasts', 'најпознатиот': 'the most famous', 'режисерот': 'the director', 'талентиран': 'talented', 'актерите': 'the actors', 'излегоа': '(they) came out',
  'сцената': 'the stage', 'публиката': 'the audience', 'ракоплескаше': 'applauded / was applauding', 'остануваат': '(they) remain / are left', 'поглавја': 'chapters', 'книгата': 'the book',
  'зедов': '(I) took', 'библиотеката': 'the library', 'коста': 'Kosta (name)', 'рацин': 'Racin (Macedonian poet, 1908–1943)', 'пишувал': 'wrote (reported)', 'романот': 'the novel',
  'семејство': 'family', 'војната': 'the war', 'билетите': 'the tickets', 'концертот': 'the concert', 'распродадени': 'sold out', 'потсетува': '(it) reminds', 'детството': 'the childhood',
  'изложбата': 'the exhibition', 'отворена': 'open (f.)', 'месецот': 'the month', 'чија': 'whose (f.)', 'уметникот': 'the artist', 'галеријата': 'the gallery', 'црвениот': 'the red', 'крст': 'cross',
  'помагаме': '(we) help', 'постарите': 'the older / the elderly', 'населбата': 'the neighbourhood', 'организацијата': 'the organisation', 'собира': '(he, she, it) collects', 'облека': 'clothes / clothing',
  'донираме': '(we) donate', 'крв': 'blood', 'чистење': 'cleaning', 'општината': 'the municipality', 'изгради': 'build', 'градоначалникот': 'the mayor', 'сретна': 'met (се сретна)',
  'жителите': 'the residents', 'мирна': 'peaceful / quiet (f.)', 'играат': '(they) play', 'игралиштето': 'the playground', 'зградата': 'the building', 'автомобилите': 'the cars',
  'паркираат': '(they) park', 'тротоарот': 'the pavement', 'клуб': 'club', 'свои': 'own (plural)', 'правила': 'rules', 'важи': '(it) is valid / applies', 'јануари': 'January', 'пушење': 'smoking',
  'рестораните': 'the restaurants', 'платив': '(I) paid', 'паркирање': 'parking', 'повикајте': 'call! (polite)', 'наши': 'our (plural)', 'заштеди': 'savings', 'месечниот': 'the monthly',
  'ни': 'to us / our', 'трошоците': 'the costs', 'храна': 'food', 'растат': '(they) grow / rise', 'трошам': '(I) spend', 'изгубив': '(I) lost', 'паричникот': 'the wallet', 'цените': 'the prices',
  'станови': 'flats', 'високи': 'high / tall (plural)', 'сѐ': 'everything / ever more', 'платите': 'the salaries', 'нашиот': 'our (the, m.)', 'доволен': 'enough / sufficient', 'плаќаш': '(you) pay',
  'просечната': 'the average (f.)', 'можеш': '(you) can', 'позајмиш': '(you) lend', 'должам': '(I) owe', 'конечно': 'finally / at last', 'вративме': '(we) paid back / returned', 'долгот': 'the debt',
  'телевизорот': 'the television set', 'купив': '(I) bought', 'дванаесет': 'twelve', 'рати': 'instalments', 'плаќањето': 'the payment', 'можно': 'possible', 'каматата': 'the interest',
  'кредитот': 'the loan', 'висока': 'high (f.)', 'твојата': 'your (the, f.)', 'најголема': 'biggest / greatest (f.)', 'посакувам': '(I) wish', 'најдобро': 'the best (n.)', 'сонувам': '(I) dream',
  'светот': 'the world', 'надевам': '(I) hope (се надевам)', 'видиме': '(we) see (ќе се видиме = we will see each other)', 'наскоро': 'soon', 'направил': 'done / made (би направил = would do)',
  'добиеш': '(you) get / win', 'купил': 'bought (би купил = I would buy)', 'покрај': 'by / beside / next to', 'помогнам': '(I) help (once)', 'прашања': 'questions', 'јавете': 'call! (polite) (јавете се)',
  'можел': 'been able (би можел = could)', 'живеел': 'lived (би живеел = would live)', 'друг': 'other / another', 'никој': 'nobody / no one', 'знае': '(he, she) knows', 'иднината': 'the future',
  'научам': '(I) learn', 'јазици': 'languages', 'планираме': '(we) plan', 'остварив': '(I) achieved / made come true', 'својот': 'own (the, m.) / my', 'само': 'only / just', 'кариерата': 'the career',
  'автопатот': 'the motorway', 'имаше': 'there was / (he, she) had', 'сообраќајна': 'traffic (adj., f.)', 'паднав': '(I) fell', 'велосипед': 'bicycle / bike', 'ногата': 'the leg',
  'брза': 'fast (f.)', 'помош': 'help (брза помош = ambulance)', 'сообраќајот': 'the traffic', 'страшен': 'terrible / awful', 'изгасна': 'went out (се изгасна)', 'сретнав': '(I) met',
  'верувам': '(I) believe', 'подоцна': 'later', 'прашањето': 'the question', 'стигнам': '(I) arrive / get there', 'таму': 'there', 'дадеш': '(you) give', 'советуваше': 'advised / was advising',
  'препорачувам': '(I) recommend', 'прочиташ': '(you) read (it through)', 'требало': 'ought (би требало = ought to)', 'твое': 'your (n.)', 'место': 'place', 'прифатил': 'accepted (би прифатил = would accept)',
  'обиди': 'try! (обиди се)', 'еднаш': 'once', 'под': 'under', 'грижи': 'worry! (не грижи се = do not worry)', 'биде': 'be (ќе биде = will be)', 'опуштам': '(I) relax (се опуштам)', 'долги': 'long (plural)',
  'прошетки': 'walks', 'знам': '(I) know', 'видиш': '(you) see', 'матка': 'Matka (canyon near Skopje)', 'пробај': 'try!', 'ајварот': 'the ajvar (red pepper relish)', 'смееш': '(you) may / are allowed',
  'пропуштиш': '(you) miss', 'минатото': 'last (the, n.)', 'посетивме': '(we) visited', 'манастирот': 'the monastery', 'свети': 'Saint', 'наум': 'Naum (saint)', 'кои': 'which / who (plural)',
  'главните': 'the main', 'знаменитости': 'sights / landmarks', 'најдовме': '(we) found',
});
})();
