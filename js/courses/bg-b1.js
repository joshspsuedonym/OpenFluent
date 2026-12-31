// OpenFluent: Bulgarian course, part 3 (CEFR B1). Adds units 21–30, each with three lessons, tips and a story.
// Same formats as bg.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bg;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Housing', 'Renting a flat, fixing problems and moving', `
    <h3>Who, which: който</h3>
    <p>“Who” and “which” in the middle of a sentence follow the gender of the noun: <b>апартаментът, който</b>, <b>квартирата, която</b>, <b>жилището, което</b>, <b>съседите, които</b>. <b>Съседът, който живее горе, е много шумен.</b></p>
    <h3>Before doing: преди да</h3>
    <p><b>преди да</b> + a verb: <b>Прочетете договора, преди да го подпишете.</b> = Read the contract before you sign it. Also <b>след като</b> = after: <b>след като се нанесохме</b>.</p>
    <h3>Renting</h3>
    <p><b>под наем</b> = for rent: <b>апартамент под наем</b>. <b>хазяин / хазяйка</b> = landlord / landlady, <b>наемател</b> = tenant.</p>`, [
    L('Renting a flat', [
      ['наем', 'rent'],
      ['хазяин', 'landlord'],
      ['наемател', 'tenant'],
      ['договор', 'contract / agreement', 'contract', 'agreement', 'lease'],
      ['депозит', 'deposit'],
      ['обзаведен', 'furnished'],
    ], [
      ['Търсим апартамент под наем.', 'We are looking for a flat to rent.', 'We are looking for an apartment to rent.', 'We are looking for a flat for rent.', 'We are looking for an apartment for rent.'],
      ['Наемът е петстотин евро на месец.', 'The rent is five hundred euros a month.', 'The rent is five hundred euros per month.'],
      ['Хазяинът иска депозит за два месеца.', 'The landlord wants a two-month deposit.', 'The landlord wants a deposit for two months.', "The landlord wants two months' deposit."],
      ['Прочетете договора, преди да го подпишете.', 'Read the contract before you sign it.', 'Read the contract before signing it.', '~Прочети договора, преди да го подпишеш.'],
      ['Апартаментът е напълно обзаведен.', 'The flat is fully furnished.', 'The apartment is fully furnished.', 'The apartment is completely furnished.', 'The flat is completely furnished.'],
      ['Предишните наематели оставиха много боклук.', 'The previous tenants left a lot of rubbish.', 'The previous tenants left lots of rubbish.', 'The previous tenants left a lot of junk.', 'The previous tenants left a lot of garbage.'],
    ]),
    L('Problems at home', [
      ['кран', 'tap / faucet', 'tap', 'faucet'],
      ['ток', 'electricity / power / current', 'electricity', 'power', 'current'],
      ['отопление', 'heating'],
      ['съсед', 'neighbour (man)', 'neighbour', 'neighbor'],
      ['шум', 'noise'],
      ['покрив', 'roof'],
    ], [
      ['Кранът в банята капе.', 'The tap in the bathroom is dripping.', 'The bathroom tap is dripping.', 'The faucet in the bathroom is dripping.', 'The tap in the bathroom drips.'],
      ['Няма ток от сутринта.', 'There has been no electricity since the morning.', 'There has been no power since this morning.', 'The power has been off since this morning.', 'There has been no electricity since this morning.'],
      ['Отоплението не работи и в апартамента е студено.', 'The heating does not work and it is cold in the flat.', 'The heating is not working and the flat is cold.', 'The heating is not working and it is cold in the apartment.', 'The heating is not working and it is cold in the flat.'],
      ['Съседите горе вдигат много шум.', 'The neighbours upstairs make a lot of noise.', 'The upstairs neighbours make a lot of noise.', 'The neighbors upstairs make a lot of noise.', 'The upstairs neighbors make a lot of noise.'],
      ['Покривът тече, когато вали.', 'The roof leaks when it rains.', 'The roof leaks whenever it rains.'],
      ['Кой ще плати ремонта?', 'Who will pay for the repairs?', 'Who is going to pay for the repair?', 'Who will pay for the repair?', 'Who is going to pay for the repairs?'],
    ]),
    L('Moving', [
      ['кашон', 'cardboard box / box', 'box', 'cardboard box'],
      ['опаковам', 'to pack / to wrap', 'to pack', 'to wrap'],
      ['камион', 'lorry / truck', 'lorry', 'truck'],
      ['квартал', 'neighbourhood / district', 'neighbourhood', 'neighborhood', 'district', 'area'],
      ['етаж', 'floor / storey', 'floor', 'storey', 'story'],
      ['нанасям се', 'to move in', 'I move in'],
    ], [
      ['Опаковахме всичко в кашони.', 'We packed everything in boxes.', 'We packed everything into boxes.', 'We have packed everything in boxes.', 'We have packed everything into boxes.'],
      ['Камионът идва в девет.', 'The lorry is coming at nine.', 'The truck is coming at nine.', 'The lorry comes at nine.', 'The truck comes at nine.'],
      ['Новият квартал е тих и зелен.', 'The new neighbourhood is quiet and green.', 'The new neighborhood is quiet and green.', 'The new area is quiet and green.', 'The new district is quiet and green.'],
      ['Живеем на петия етаж без асансьор.', 'We live on the fifth floor without a lift.', 'We live on the fifth floor with no lift.', 'We live on the fifth floor without an elevator.', 'We live on the fifth floor with no elevator.'],
      ['Кога се нанасяте?', 'When are you moving in?', 'When do you move in?', '~Кога се нанасяш?'],
      ['Ще ми помогнеш ли с кашоните?', 'Will you help me with the boxes?', 'Can you help me with the boxes?', 'Could you help me with the boxes?'],
    ]),
  ], { title: 'Новият апартамент', lines: [
    ['Ивана', 'Е, как е новият апартамент?', 'So, how is the new flat?'],
    ['Борис', 'Хубав е, светъл е и има голям балкон.', 'It is nice, it is bright and it has a big balcony.'],
    ['Ивана', 'А няма ли някакви проблеми?', 'And are there no problems?'],
    ['Борис', 'Има. Кранът в кухнята капе, а отоплението не работи.', 'There are. The kitchen tap drips and the heating does not work.'],
    ['Ивана', 'Каза ли на хазяина?', 'Did you tell the landlord?'],
    ['Борис', 'Да. Обеща, че ще прати майстор, но това беше преди две седмици.', 'Yes. He promised to send a repairman, but that was two weeks ago.'],
  ], q: [['What does Boris like about the flat?', ['It is bright and has a big balcony', 'It is cheap', 'It is near his work']], ['What is broken?', ['The kitchen tap and the heating', 'The roof and the lift', 'The window and the door']], ['When did the landlord promise to send a repairman?', ['Two weeks ago', 'Yesterday', 'Last month']]] }),

  U('Education', 'Exams, courses and learning a language', `
    <h3>If: ако</h3>
    <p>For a real possibility, use <b>ако</b> + present and <b>ще</b> in the result: <b>Ако учиш, ще издържиш.</b> = If you study, you will pass. Bulgarian does not put <b>ще</b> after <b>ако</b>.</p>
    <h3>In order to: за да</h3>
    <p><b>за да</b> + verb: <b>Уча български, за да говоря с баба си.</b> = I am learning Bulgarian so that I can talk to my grandmother.</p>
    <h3>Marks</h3>
    <p>Bulgarian schools mark from 2 to 6. <b>Шестица</b> (a six) is excellent, <b>двойка</b> (a two) is a fail. Subjects take <b>по</b>: <b>изпит по математика</b>, <b>шестица по химия</b>.</p>`, [
    L('Exams', [
      ['изпит', 'exam / examination', 'exam', 'examination', 'test'],
      ['оценка', 'mark / grade', 'mark', 'grade'],
      ['издържам', 'to pass (an exam) / to bear', 'to pass', 'to bear', 'to stand'],
      ['подготвям се', 'to prepare (oneself) / to get ready', 'to prepare', 'to get ready'],
      ['шестица', 'six (top mark)', 'six', 'top mark', 'an A'],
      ['преписвам', 'to copy / to cheat (in a test)', 'to copy', 'to cheat'],
    ], [
      ['Утре имам изпит по математика.', 'Tomorrow I have a maths exam.', 'I have a math exam tomorrow.', 'I have a maths exam tomorrow.', 'Tomorrow I have an exam in maths.', 'Tomorrow I have a math exam.'],
      ['Ако се подготвиш добре, ще издържиш.', 'If you prepare well, you will pass.', 'If you get ready properly, you will pass.'],
      ['Издържах изпита с отлична оценка.', 'I passed the exam with an excellent mark.', 'I passed the exam with an excellent grade.', 'I passed the exam with top marks.'],
      ['Получих шестица по химия!', 'I got a six in chemistry!', 'I got top marks in chemistry!', 'I got an A in chemistry!'],
      ['Учителят го хвана да преписва.', 'The teacher caught him cheating.', 'The teacher caught him copying.'],
      ['Подготвям се за изпита цяла седмица.', 'I have been preparing for the exam all week.', 'I am preparing for the exam all week.', 'I have been preparing for the exam for a whole week.'],
    ]),
    L('Courses', [
      ['курс', 'course / class', 'course', 'class'],
      ['урок', 'lesson'],
      ['домашно', 'homework'],
      ['упражнение', 'exercise'],
      ['записвам се', 'to sign up / to enrol', 'to sign up', 'to enrol', 'to enroll', 'to register'],
      ['преподавател', 'lecturer / instructor', 'lecturer', 'instructor', 'tutor'],
    ], [
      ['Записах се на курс по испански.', 'I signed up for a Spanish course.', 'I enrolled on a Spanish course.', 'I enrolled in a Spanish course.', 'I have signed up for a Spanish course.', 'I signed up for Spanish classes.'],
      ['Урокът започва в шест и половина.', 'The lesson starts at half past six.', 'The lesson begins at six thirty.', 'The class starts at half past six.', 'The lesson starts at six thirty.'],
      ['Направи ли си домашното?', 'Have you done your homework?', 'Did you do your homework?'],
      ['Това упражнение е много лесно.', 'This exercise is very easy.', 'That exercise is very easy.'],
      ['Преподавателката ни е от Испания.', 'Our teacher is from Spain.', 'Our instructor is from Spain.', 'Our lecturer is from Spain.', 'Our tutor is from Spain.'],
      ['Курсът трае три месеца.', 'The course lasts three months.', 'The course lasts for three months.', 'The course takes three months.'],
    ]),
    L('Learning a language', [
      ['граматика', 'grammar'],
      ['произношение', 'pronunciation'],
      ['речник', 'dictionary / vocabulary', 'dictionary', 'vocabulary'],
      ['грешка', 'mistake / error', 'mistake', 'error'],
      ['превеждам', 'to translate', 'I translate', 'translate'],
      ['научавам', 'to learn (and know) / to find out', 'to learn', 'to find out'],
    ], [
      ['Българската граматика не е толкова трудна.', 'Bulgarian grammar is not that difficult.', 'Bulgarian grammar is not so difficult.', 'Bulgarian grammar is not that hard.', 'Bulgarian grammar is not so hard.'],
      ['Произношението ти е много добро.', 'Your pronunciation is very good.', '~Произношението ви е много добро.'],
      ['Търся думата в речника.', 'I am looking the word up in the dictionary.', 'I am looking up the word in the dictionary.', 'I look the word up in the dictionary.', 'I am looking for the word in the dictionary.'],
      ['Всеки прави грешки.', 'Everyone makes mistakes.', 'Everybody makes mistakes.'],
      ['Можеш ли да ми преведеш това писмо?', 'Can you translate this letter for me?', 'Could you translate this letter for me?', '~Можете ли да ми преведете това писмо?'],
      ['Научих сто нови думи този месец.', 'I learned a hundred new words this month.', 'I have learned a hundred new words this month.', 'I learnt a hundred new words this month.', 'I have learnt a hundred new words this month.', '=Този месец научих сто нови думи.'],
    ]),
  ], { title: 'Преди изпита', lines: [
    ['Мила', 'Утре е изпитът по английски, а аз нищо не знам!', 'The English exam is tomorrow and I know nothing!'],
    ['Борис', 'Не е вярно. Ти учиш от месеци.', 'That is not true. You have been studying for months.'],
    ['Мила', 'Граматиката е добре, но произношението ми е ужасно.', 'The grammar is fine, but my pronunciation is terrible.'],
    ['Борис', 'Изпитът е писмен, нали? Произношението няма значение.', 'The exam is written, isn\'t it? Pronunciation does not matter.'],
    ['Мила', 'Прав си! Добре, ще повторя думите и ще си легна рано.', 'You are right! All right, I will go over the words and go to bed early.'],
    ['Борис', 'Точно така. Ако спиш добре, ще се справиш.', 'Exactly. If you sleep well, you will manage.'],
  ], q: [['Which exam is tomorrow?', ['English', 'Maths', 'Chemistry']], ['What is Mila worried about?', ['Her pronunciation', 'Her grammar', 'Her teacher']], ['Why does pronunciation not matter?', ['The exam is written', 'The exam is cancelled', 'The teacher is kind']]] }),

  U('Complaints', 'Returns, complaints and shopping online', `
    <h3>Would: бих</h3>
    <p>The polite “would” is <b>бих</b> + the <b>-л</b> form: <b>бих искал</b> (a man), <b>бих искала</b> (a woman). Forms: <b>бих, би, би, бихме, бихте, биха</b>. <b>Бихте ли ми помогнали?</b> = Would you help me?</p>
    <h3>Complaining about something</h3>
    <p><b>оплаквам се от</b> = to complain about: <b>Оплаквам се от обслужването.</b> <b>недоволен съм от</b> = I am unhappy with.</p>
    <h3>Getting your money back</h3>
    <p><b>Искам да си върна парите.</b> = I want my money back. <b>Може ли да го сменя?</b> = Can I exchange it? Keep the <b>касовата бележка</b> (the receipt).</p>`, [
    L('Returns', [
      ['връщам', 'to return / to give back', 'to return', 'to give back', 'to take back'],
      ['касова бележка', 'receipt', 'till receipt'],
      ['сменям', 'to change / to exchange', 'to change', 'to exchange', 'to swap'],
      ['повреден', 'damaged'],
      ['рекламация', 'complaint about goods / warranty claim', 'complaint', 'claim', 'warranty claim'],
      ['клиент', 'customer / client', 'customer', 'client'],
    ], [
      ['Искам да върна тези обувки.', 'I want to return these shoes.', 'I would like to return these shoes.', 'I want to take these shoes back.'],
      ['Имате ли касова бележка?', 'Do you have the receipt?', 'Do you have a receipt?', 'Have you got the receipt?', 'Have you got a receipt?'],
      ['Може ли да ги сменя с друг размер?', 'Can I exchange them for another size?', 'Can I change them for a different size?', 'May I exchange them for another size?', 'Can I swap them for another size?'],
      ['Кутията беше повредена.', 'The box was damaged.'],
      ['Подадох рекламация за телевизора.', 'I made a complaint about the television.', 'I filed a complaint about the TV.', 'I made a warranty claim for the TV.', 'I submitted a complaint about the television.'],
      ['Клиентът винаги е прав.', 'The customer is always right.'],
    ]),
    L('Complaining', [
      ['оплаквам се', 'to complain', 'I complain', 'complain'],
      ['управител', 'manager'],
      ['обслужване', 'service'],
      ['груб', 'rude / rough', 'rude', 'rough'],
      ['извинение', 'apology / excuse', 'apology', 'excuse'],
      ['недоволен', 'dissatisfied / unhappy', 'dissatisfied', 'unhappy', 'displeased'],
    ], [
      ['Искам да говоря с управителя.', 'I want to speak to the manager.', 'I would like to speak to the manager.', 'I want to talk to the manager.', 'I would like to talk to the manager.', 'I want to speak with the manager.'],
      ['Обслужването тук е ужасно.', 'The service here is terrible.', 'The service here is awful.', 'The service is terrible here.'],
      ['Сервитьорът беше много груб.', 'The waiter was very rude.'],
      ['Очаквам извинение.', 'I expect an apology.'],
      ['Защо винаги се оплакваш?', 'Why do you always complain?', 'Why are you always complaining?'],
      ['Много съм недоволна от ремонта.', 'I am very unhappy with the repair.', 'I am very dissatisfied with the repairs.', 'I am very unhappy with the repairs.', 'I am very dissatisfied with the repair.', '~Много съм недоволен от ремонта.'],
    ]),
    L('Shopping online', [
      ['поръчвам', 'to order', 'I order', 'order'],
      ['доставка', 'delivery / shipping', 'delivery', 'shipping'],
      ['куриер', 'courier / delivery man', 'courier', 'delivery man', 'delivery driver'],
      ['кошница', 'basket / cart', 'basket', 'cart', 'shopping basket'],
      ['отстъпка', 'discount'],
      ['наложен платеж', 'cash on delivery', 'payment on delivery'],
    ], [
      ['Поръчах си рокля онлайн.', 'I ordered a dress online.', 'I have ordered a dress online.', 'I ordered myself a dress online.'],
      ['Доставката е безплатна.', 'Delivery is free.', 'The delivery is free.', 'Shipping is free.'],
      ['Куриерът ще се обади, преди да дойде.', 'The courier will call before he comes.', 'The courier will ring before coming.', 'The courier will call before coming.', 'The courier will phone before he comes.'],
      ['Сложих три неща в кошницата.', 'I put three things in the basket.', 'I have put three items in the basket.', 'I put three items in the cart.', 'I put three items in the basket.'],
      ['Днес има двайсет процента отстъпка.', 'There is a twenty percent discount today.', 'Today there is twenty percent off.', 'Today there is a twenty percent discount.', 'There is twenty percent off today.', 'There is a twenty per cent discount today.'],
      ['Ще платя с наложен платеж.', 'I will pay cash on delivery.', 'I will pay on delivery.', 'I will pay by cash on delivery.'],
    ]),
  ], { title: 'Грешният размер', lines: [
    ['Клиентката', 'Добър ден. Поръчах тези обувки онлайн, но са ми малки.', 'Good afternoon. I ordered these shoes online, but they are too small for me.'],
    ['Продавачът', 'Можем да ги сменим. Имате ли касова бележка?', 'We can exchange them. Do you have the receipt?'],
    ['Клиентката', 'Ето я. Искам размер трийсет и девет.', 'Here it is. I would like size thirty-nine.'],
    ['Продавачът', 'Съжалявам, трийсет и девет нямаме в черно. Само в кафяво.', 'I am sorry, we do not have thirty-nine in black. Only in brown.'],
    ['Клиентката', 'Тогава бих искала да си върна парите.', 'Then I would like my money back.'],
    ['Продавачът', 'Разбира се. Парите ще ви бъдат върнати по картата до три дни.', 'Of course. The money will be refunded to your card within three days.'],
  ], q: [['What is wrong with the shoes?', ['They are too small', 'They are damaged', 'They are the wrong colour']], ['Which colour is available in size thirty-nine?', ['Brown', 'Black', 'White']], ['What does the customer decide?', ['To get her money back', 'To take the brown ones', 'To order online again']]] }),

  U('Relationships', 'Invitations, arguments, apologies and love', `
    <h3>Each other: се</h3>
    <p><b>се</b> also means “each other”: <b>Обичаме се.</b> = We love each other. <b>Карат се.</b> = They are arguing (with each other). <b>Видяхме се вчера.</b> = We saw each other yesterday.</p>
    <h3>Sorry</h3>
    <p><b>Извинявай</b> (or polite <b>извинете</b>) = sorry, excuse me. <b>Съжалявам</b> = I am sorry, I regret it: <b>Съжалявам, че закъснях.</b> To forgive: <b>Прощавам ти.</b> = I forgive you.</p>
    <h3>At someone's place: у</h3>
    <p><b>у</b> = at someone's home: <b>купон у Мария</b> = a party at Maria's. <b>Ела у нас!</b> = Come round to ours!</p>`, [
    L('Invitations', [
      ['каня', 'to invite', 'I invite', 'invite'],
      ['покана', 'invitation'],
      ['рожден ден', 'birthday'],
      ['празнувам', 'to celebrate', 'I celebrate', 'celebrate'],
      ['гост', 'guest / visitor', 'guest', 'visitor'],
      ['купон', 'party (informal)', 'party'],
    ], [
      ['Каня те на рождения си ден.', 'I am inviting you to my birthday.', 'I invite you to my birthday party.', 'I am inviting you to my birthday party.', 'I invite you to my birthday.'],
      ['Благодаря за поканата!', 'Thank you for the invitation!', 'Thanks for the invitation!', 'Thanks for inviting me!'],
      ['Къде ще празнуваш?', 'Where will you celebrate?', 'Where are you going to celebrate?', 'Where are you celebrating?'],
      ['Гостите идват в осем.', 'The guests are coming at eight.', 'The guests arrive at eight.', 'The guests come at eight.'],
      ['В събота има купон у Мария.', "There is a party at Maria's on Saturday.", "On Saturday there is a party at Maria's.", 'Maria is having a party on Saturday.'],
      ['Съжалявам, не мога да дойда.', 'I am sorry, I cannot come.', 'Sorry, I cannot come.', 'I am sorry, I cannot make it.', 'Sorry, I cannot make it.'],
    ]),
    L('Arguments', [
      ['карам се', 'to argue / to quarrel', 'to argue', 'to quarrel', 'to fight'],
      ['вина', 'fault / guilt / blame', 'fault', 'guilt', 'blame'],
      ['ревнив', 'jealous'],
      ['лъжа', 'lie (untruth)', 'lie', 'a lie', 'untruth'],
      ['крещя', 'to shout / to yell', 'to shout', 'to yell', 'to scream'],
      ['спор', 'argument / dispute', 'argument', 'dispute', 'debate'],
    ], [
      ['Пак ли се карахте?', 'Did you argue again?', 'Were you arguing again?', 'Have you been arguing again?', 'Did you have a fight again?'],
      ['Не е моя вината!', 'It is not my fault!'],
      ['Той е много ревнив.', 'He is very jealous.'],
      ['Това е лъжа!', 'That is a lie!', 'This is a lie!', 'It is a lie!'],
      ['Не ми крещи!', 'Do not shout at me!', 'Do not yell at me!', 'Stop shouting at me!', '~Не ми крещете!'],
      ['Спорът продължи цяла нощ.', 'The argument went on all night.', 'The argument lasted all night.', 'The dispute lasted all night.', 'The argument went on the whole night.'],
    ]),
    L('Apologies and love', [
      ['съжалявам', 'to be sorry / to regret', 'to be sorry', 'to regret', 'I am sorry', 'sorry'],
      ['прощавам', 'to forgive', 'I forgive', 'forgive'],
      ['влюбен', 'in love'],
      ['целувка', 'kiss'],
      ['сърце', 'heart'],
      ['гадже', 'boyfriend or girlfriend (informal)', 'boyfriend', 'girlfriend', 'partner'],
    ], [
      ['Съжалявам, не исках да те обидя.', 'I am sorry, I did not mean to offend you.', 'Sorry, I did not mean to hurt you.', 'I am sorry, I did not mean to hurt you.', 'Sorry, I did not mean to offend you.', 'I am sorry, I did not want to offend you.'],
      ['Можеш ли да ми простиш?', 'Can you forgive me?', 'Will you forgive me?', 'Could you forgive me?'],
      ['Влюбена съм в него.', 'I am in love with him.', '~Влюбен съм в нея.'],
      ['Тя му даде целувка.', 'She gave him a kiss.', 'She kissed him.'],
      ['Обичам те с цялото си сърце.', 'I love you with all my heart.', 'I love you with my whole heart.'],
      ['Имаш ли гадже?', 'Do you have a boyfriend?', 'Do you have a girlfriend?', 'Have you got a boyfriend?', 'Have you got a girlfriend?', 'Are you seeing anyone?'],
    ]),
  ], { title: 'Рожденият ден', lines: [
    ['Ани', 'Защо не дойде на рождения ми ден? Чаках те цяла вечер.', 'Why did you not come to my birthday? I waited for you all evening.'],
    ['Борис', 'Съжалявам. Имах много работа и забравих.', 'I am sorry. I had a lot of work and I forgot.'],
    ['Ани', 'Забрави? Пратих ти покана преди две седмици!', 'You forgot? I sent you an invitation two weeks ago!'],
    ['Борис', 'Знам. Вината е изцяло моя. Можеш ли да ми простиш?', 'I know. It is entirely my fault. Can you forgive me?'],
    ['Ани', 'Ще си помисля.', 'I will think about it.'],
    ['Борис', 'Тогава те каня на вечеря в петък. Аз черпя!', 'Then I am inviting you to dinner on Friday. My treat!'],
  ], q: [['Why is Ani upset?', ['Boris missed her birthday', 'Boris was rude', 'Boris lost her present']], ['When did she send the invitation?', ['Two weeks ago', 'Yesterday', 'A month ago']], ['How does Boris try to make up?', ['He invites her to dinner', 'He buys her flowers', 'He writes her a letter']]] }),

  U('Culture', 'Theatre, books, music and exhibitions', `
    <h3>By someone: на</h3>
    <p>The author or artist takes <b>на</b>: <b>роман на Йордан Йовков</b> = a novel by Yordan Yovkov, <b>картина на Майстора</b>. A film or play <b>по</b> a book is based on it: <b>филм по роман на…</b></p>
    <h3>Remind and like</h3>
    <p><b>напомня ми за</b> = it reminds me of: <b>Тази песен ми напомня за лятото.</b> <b>харесва ми</b> = I like it; <b>хареса ми</b> = I liked it (once).</p>
    <h3>Famous names</h3>
    <p><b>Христо Ботев</b> and <b>Иван Вазов</b> are the classic poets every child learns; <b>Елин Пелин</b> wrote short stories of village life.</p>`, [
    L('Theatre', [
      ['театър', 'theatre / theater', 'theatre', 'theater'],
      ['представление', 'performance / show', 'performance', 'show'],
      ['актьор', 'actor'],
      ['актриса', 'actress'],
      ['сцена', 'stage / scene', 'stage', 'scene'],
      ['пиеса', 'play (theatre)', 'play'],
    ], [
      ['Ходим на театър веднъж в месеца.', 'We go to the theatre once a month.', 'We go to the theater once a month.'],
      ['Представлението започва в седем.', 'The performance starts at seven.', 'The show starts at seven.', 'The performance begins at seven.', 'The show begins at seven.'],
      ['Този актьор е много известен.', 'This actor is very famous.', 'That actor is very famous.', 'This actor is very well known.'],
      ['Актрисата излезе на сцената.', 'The actress came out on stage.', 'The actress came onto the stage.', 'The actress walked onto the stage.', 'The actress came out onto the stage.'],
      ['Пиесата е по разказ на Елин Пелин.', 'The play is based on a story by Elin Pelin.', 'The play is based on a short story by Elin Pelin.'],
    ]),
    L('Books', [
      ['роман', 'novel'],
      ['писател', 'writer'],
      ['разказ', 'story / short story', 'story', 'short story', 'account'],
      ['стихотворение', 'poem'],
      ['автор', 'author'],
      ['библиотека', 'library / bookcase', 'library', 'bookcase'],
    ], [
      ['Чета роман на Георги Господинов.', 'I am reading a novel by Georgi Gospodinov.', 'I read a novel by Georgi Gospodinov.'],
      ['Кой е любимият ти писател?', 'Who is your favourite writer?', 'Who is your favorite writer?', 'Who is your favourite author?', 'Who is your favorite author?'],
      ['Тя пише кратки разкази.', 'She writes short stories.'],
      ['Научихме едно стихотворение на Ботев наизуст.', 'We learned a poem by Botev by heart.', 'We learnt a poem by Botev by heart.', 'We have learned a poem by Botev by heart.'],
      ['Авторът ще подписва книги в събота.', 'The author will be signing books on Saturday.', 'The author will sign books on Saturday.'],
      ['Взех тази книга от библиотеката.', 'I got this book from the library.', 'I borrowed this book from the library.', 'I took this book from the library.'],
    ]),
    L('Music and art', [
      ['песен', 'song'],
      ['певица', 'singer (woman)', 'singer'],
      ['певец', 'singer (man)', 'singer'],
      ['изложба', 'exhibition / show', 'exhibition', 'exhibit'],
      ['картина', 'painting / picture', 'painting', 'picture'],
      ['художник', 'artist / painter', 'artist', 'painter'],
    ], [
      ['Тази песен ми напомня за лятото.', 'This song reminds me of summer.', 'This song reminds me of the summer.'],
      ['Певицата има прекрасен глас.', 'The singer has a wonderful voice.', 'The singer has a beautiful voice.', 'The singer has a lovely voice.'],
      ['Любимият ми певец е от Пловдив.', 'My favourite singer is from Plovdiv.', 'My favorite singer is from Plovdiv.'],
      ['Ходихме на изложба на съвременно изкуство.', 'We went to an exhibition of contemporary art.', 'We went to a contemporary art exhibition.', 'We went to a modern art exhibition.', 'We went to an exhibition of modern art.'],
      ['Тази картина струва милиони.', 'This painting is worth millions.', 'This painting costs millions.', 'That painting is worth millions.'],
      ['Художникът рисува само морето.', 'The artist paints only the sea.', 'The painter only paints the sea.', 'The artist only paints the sea.', 'The painter paints only the sea.'],
    ]),
  ], { title: 'След представлението', lines: [
    ['Мила', 'Как ти се стори пиесата?', 'What did you think of the play?'],
    ['Стефан', 'Актьорите бяха страхотни, но беше много дълга.', 'The actors were great, but it was very long.'],
    ['Мила', 'Три часа! Аз почти заспах във второто действие.', 'Three hours! I almost fell asleep in the second act.'],
    ['Стефан', 'А на мен ми хареса краят. Не го очаквах.', 'But I liked the ending. I did not expect it.'],
    ['Мила', 'Книгата е по-добра. Чела ли си романа?', 'The book is better. Have you read the novel?'],
    ['Стефан', 'Не, но сега ще го прочета.', 'No, but now I will read it.'],
  ], q: [['How long was the play?', ['Three hours', 'One hour', 'Two hours']], ['What did Stefan like?', ['The ending', 'The music', 'The first act']], ['What does Mila think?', ['The book is better', 'The play is better', 'Both are boring']]] }),

  U('Community', 'Volunteering, your town and rules', `
    <h3>Rules with се</h3>
    <p><b>се</b> + verb makes a general rule with no person: <b>Тук не се пуши.</b> = No smoking here. <b>Как се стига до гарата?</b> = How do you get to the station? <b>Това не се прави.</b> = That is not done.</p>
    <h3>Allowed and forbidden</h3>
    <p><b>разрешено е</b> = it is allowed, <b>забранено е</b> = it is forbidden, <b>не може да</b> = you cannot. A sign may just say <b>Забранено паркирането!</b></p>
    <h3>Helping: помагам на</h3>
    <p>“To help someone” uses <b>на</b>: <b>помагам на баба</b>, <b>помагаме на бездомни животни</b>. With a short word: <b>Помогни ми!</b></p>`, [
    L('Volunteering', [
      ['доброволец', 'volunteer'],
      ['помагам', 'to help', 'I help', 'help'],
      ['благотворителност', 'charity'],
      ['събирам', 'to collect / to gather', 'to collect', 'to gather', 'to pick up'],
      ['дарявам', 'to donate / to give', 'to donate', 'to give away'],
      ['бездомен', 'homeless / stray', 'homeless', 'stray'],
    ], [
      ['Работя като доброволец в болницата.', 'I work as a volunteer at the hospital.', 'I volunteer at the hospital.', 'I work as a volunteer in the hospital.', 'I volunteer in the hospital.'],
      ['Можеш ли да ми помогнеш?', 'Can you help me?', 'Could you help me?', '~Можете ли да ми помогнете?'],
      ['Събираме пари за благотворителност.', 'We are collecting money for charity.', 'We collect money for charity.', 'We are raising money for charity.'],
      ['Дарих старите си дрехи.', 'I donated my old clothes.', 'I gave away my old clothes.', 'I have donated my old clothes.'],
      ['Помагаме на бездомни животни.', 'We help homeless animals.', 'We help stray animals.'],
      ['Децата събират боклука в парка.', 'The children are collecting the rubbish in the park.', 'The children are picking up litter in the park.', 'The children collect the rubbish in the park.', 'The kids are picking up the rubbish in the park.'],
    ]),
    L('Your town', [
      ['кмет', 'mayor'],
      ['община', 'municipality / council', 'municipality', 'council', 'town council'],
      ['площад', 'square (in a town)', 'square'],
      ['сграда', 'building'],
      ['паметник', 'monument / statue', 'monument', 'statue', 'memorial'],
      ['жител', 'resident / inhabitant', 'resident', 'inhabitant'],
    ], [
      ['Кметът обеща нов парк.', 'The mayor promised a new park.', 'The mayor has promised a new park.'],
      ['Общината ремонтира улицата.', 'The municipality is repairing the street.', 'The council is repairing the street.', 'The council repaired the street.', 'The municipality repaired the street.'],
      ['Срещаме се на площада.', 'We are meeting in the square.', 'We meet in the square.', 'We are meeting on the square.'],
      ['Тази сграда е от деветнайсети век.', 'This building is from the nineteenth century.', 'This building dates from the nineteenth century.', 'That building is from the nineteenth century.'],
      ['Паметникът е в центъра на града.', 'The monument is in the centre of the town.', 'The monument is in the city centre.', 'The monument is in the center of the city.', 'The monument is in the centre of the city.', 'The monument is in the town centre.'],
      ['Градът има триста хиляди жители.', 'The city has three hundred thousand inhabitants.', 'The town has three hundred thousand residents.', 'The city has three hundred thousand residents.', 'The town has three hundred thousand inhabitants.'],
    ]),
    L('Rules', [
      ['правило', 'rule'],
      ['забранено', 'forbidden / prohibited', 'forbidden', 'prohibited', 'not allowed'],
      ['разрешено', 'allowed / permitted', 'allowed', 'permitted'],
      ['глоба', 'fine (penalty)', 'fine', 'penalty'],
      ['пуша', 'to smoke', 'I smoke', 'smoke'],
      ['паркирам', 'to park', 'I park', 'park'],
    ], [
      ['Тук не се пуши.', 'No smoking here.', 'Smoking is not allowed here.', 'You cannot smoke here.', 'People do not smoke here.'],
      ['Паркирането е забранено.', 'Parking is forbidden.', 'Parking is prohibited.', 'Parking is not allowed.', 'No parking.'],
      ['Разрешено ли е да се снима?', 'Is it allowed to take photos?', 'Are photos allowed?', 'Is taking photos allowed?', 'Is photography allowed?', 'Can you take photos?'],
      ['Платих глоба от петдесет евро.', 'I paid a fifty-euro fine.', 'I paid a fine of fifty euros.'],
      ['Не може да паркираш тук.', 'You cannot park here.', 'You are not allowed to park here.', 'You can not park here.'],
      ['Правилата са за всички.', 'The rules are for everyone.', 'Rules are for everyone.', 'The rules apply to everyone.', 'The rules are for everybody.'],
    ]),
  ], { title: 'Чист квартал', lines: [
    ['Ивана', 'В събота събираме боклука в парка. Ще дойдеш ли?', 'On Saturday we are picking up the rubbish in the park. Will you come?'],
    ['Никола', 'Защо не го събира общината?', 'Why does the council not pick it up?'],
    ['Ивана', 'Събира го, но веднъж в месеца. А хората хвърлят всеки ден.', 'It does, but once a month. And people throw rubbish every day.'],
    ['Никола', 'Добре, ще дойда. Колко доброволци ще има?', 'All right, I will come. How many volunteers will there be?'],
    ['Ивана', 'Около двайсет. Кметът също обеща да дойде.', 'About twenty. The mayor also promised to come.'],
    ['Никола', 'Кметът? Ще повярвам, когато го видя.', 'The mayor? I will believe it when I see it.'],
  ], q: [['What is happening on Saturday?', ['A clean-up in the park', 'A concert in the square', 'A meeting with the mayor']], ['How many volunteers are expected?', ['About twenty', 'About five', 'About a hundred']], ['How does Nikola feel about the mayor coming?', ['He doubts it', 'He is excited', 'He is angry']]] }),

  U('Money', 'Saving, prices and lending', `
    <h3>Too much: твърде</h3>
    <p><b>твърде</b> = too: <b>твърде скъпо</b> = too expensive, <b>харчиш твърде много</b> = you spend too much. <b>Прекалено</b> means the same, a little stronger.</p>
    <h3>Owing and lending</h3>
    <p><b>Дължа ти десет евро.</b> = I owe you ten euros. <b>назаем</b> works both ways: <b>Дай ми назаем</b> = lend me; <b>Взех назаем</b> = I borrowed.</p>
    <h3>All: всички, всичко, целият</h3>
    <p><b>всичко</b> = everything, <b>всички</b> = everyone or all (plural): <b>всичките ни спестявания</b> = all our savings. <b>целият ден</b> = the whole day, <b>цялата заплата</b> = the whole salary.</p>`, [
    L('Saving', [
      ['спестявам', 'to save (money)', 'to save', 'to save up'],
      ['спестявания', 'savings'],
      ['харча', 'to spend (money)', 'to spend', 'I spend'],
      ['бюджет', 'budget'],
      ['разход', 'expense / cost', 'expense', 'cost', 'spending'],
      ['месечен', 'monthly'],
    ], [
      ['Спестявам за нова кола.', 'I am saving for a new car.', 'I am saving up for a new car.', 'I save for a new car.'],
      ['Всичките ни спестявания са в банката.', 'All our savings are in the bank.', 'All of our savings are in the bank.'],
      ['Харчиш твърде много за дрехи.', 'You spend too much on clothes.', 'You are spending too much on clothes.'],
      ['Трябва ни семеен бюджет.', 'We need a family budget.', 'We need a household budget.'],
      ['Разходите за ток са високи.', 'Electricity costs are high.', 'The electricity costs are high.', 'The cost of electricity is high.', 'Spending on electricity is high.'],
      ['Каква е месечната ти заплата?', 'What is your monthly salary?', 'How much is your monthly salary?', '~Каква е месечната ви заплата?'],
    ]),
    L('Prices', [
      ['цена', 'price'],
      ['инфлация', 'inflation'],
      ['намаление', 'reduction / markdown', 'reduction', 'markdown', 'discount'],
      ['безплатен', 'free (of charge)', 'free', 'free of charge'],
      ['разпродажба', 'sale (in shops)', 'sale', 'sales', 'clearance'],
      ['изгоден', 'good value / worthwhile', 'good value', 'worthwhile', 'favourable', 'cheap'],
    ], [
      ['Цените растат всеки месец.', 'Prices are rising every month.', 'Prices go up every month.', 'Prices rise every month.', 'The prices are going up every month.'],
      ['Инфлацията тази година е висока.', 'Inflation is high this year.', 'This year inflation is high.', 'Inflation this year is high.'],
      ['Има голямо намаление на зимните обувки.', 'There is a big reduction on winter shoes.', 'Winter shoes are heavily reduced.', 'There is a big discount on winter shoes.'],
      ['Входът в музея е безплатен в неделя.', 'Entry to the museum is free on Sundays.', 'Admission to the museum is free on Sunday.', 'The museum is free on Sundays.', 'Entrance to the museum is free on Sunday.', 'Admission to the museum is free on Sundays.'],
      ['Разпродажбата започва в понеделник.', 'The sale starts on Monday.', 'The sale begins on Monday.', 'The sales start on Monday.'],
      ['Това предложение е много изгодно.', 'This offer is very good value.', 'This is a very good deal.', 'This offer is very good.', 'That offer is very good value.'],
    ]),
    L('Lending', [
      ['заем', 'loan'],
      ['дължа', 'to owe', 'I owe', 'owe'],
      ['кредит', 'credit / bank loan', 'credit', 'bank loan', 'mortgage'],
      ['лихва', 'interest (on money)', 'interest', 'interest rate'],
      ['дълг', 'debt'],
      ['назаем', 'on loan (to lend or borrow)', 'on loan', 'lend', 'borrow'],
    ], [
      ['Можеш ли да ми дадеш назаем двайсет евро?', 'Can you lend me twenty euros?', 'Could you lend me twenty euros?', 'Can I borrow twenty euros?', 'Could I borrow twenty euros from you?'],
      ['Колко ти дължа?', 'How much do I owe you?', '~Колко ви дължа?'],
      ['Взехме кредит за жилище.', 'We took out a mortgage.', 'We took out a home loan.', 'We took a loan for a home.', 'We took out a housing loan.'],
      ['Лихвата е четири процента.', 'The interest is four percent.', 'The interest rate is four percent.', 'The interest is four per cent.', 'The interest rate is four per cent.'],
      ['Най-после изплатих всичките си дългове.', 'I finally paid off all my debts.', 'I have finally paid off all my debts.', 'At last I paid off all my debts.', 'At last I have paid off all my debts.'],
      ['Банката ни отпусна заем.', 'The bank gave us a loan.', 'The bank granted us a loan.'],
    ]),
  ], { title: 'Двайсет евро', lines: [
    ['Борис', 'Мила, можеш ли да ми дадеш назаем двайсет евро?', 'Mila, can you lend me twenty euros?'],
    ['Мила', 'Пак ли? Миналата седмица ти дадох десет.', 'Again? Last week I gave you ten.'],
    ['Борис', 'Знам. Заплатата ми идва в петък и ще ти върна всичко.', 'I know. My salary comes on Friday and I will pay you everything back.'],
    ['Мила', 'За какво са ти парите?', 'What do you need the money for?'],
    ['Борис', 'Има разпродажба и якето, което харесвам, е с петдесет процента намаление.', 'There is a sale and the jacket I like is fifty percent off.'],
    ['Мила', 'Борисе, трябва ти бюджет, а не ново яке!', 'Boris, you need a budget, not a new jacket!'],
  ], q: [['How much does Boris want to borrow?', ['Twenty euros', 'Ten euros', 'Fifty euros']], ['When does his salary come?', ['On Friday', 'On Monday', 'Next month']], ['What does he want to buy?', ['A jacket', 'Shoes', 'A phone']]] }),

  U('Dreams', 'Wishes, hopes and what you would do', `
    <h3>What would you do?</h3>
    <p><b>бих</b> + the <b>-л</b> form: <b>Бих пътувал по света.</b> = I would travel the world. To a friend: <b>Какво би направил?</b> = What would you do?</p>
    <h3>If I had…: ако имах</h3>
    <p>For something unreal, use the past after <b>ако</b>: <b>Ако имах пари, щях да купя къща.</b> = If I had money, I would buy a house. <b>щях да</b> (“I was going to”) is the most natural spoken result; <b>бих купил</b> also works.</p>
    <h3>Hoping and wishing</h3>
    <p><b>Надявам се, че…</b> = I hope that… <b>Желая ти…</b> = I wish you…: <b>Желая ти успех!</b> <b>Дано</b> = let's hope: <b>Дано не вали.</b> = Hopefully it will not rain.</p>`, [
    L('Wishes', [
      ['мечта', 'dream (wish)', 'dream', 'wish'],
      ['мечтая', 'to dream (of)', 'to dream', 'to dream of', 'I dream'],
      ['желание', 'wish / desire', 'wish', 'desire'],
      ['надявам се', 'to hope', 'I hope', 'hope'],
      ['късмет', 'luck / good luck', 'luck', 'good luck'],
      ['сбъдвам се', 'to come true', 'come true'],
    ], [
      ['Мечтата ми е да видя Япония.', 'My dream is to see Japan.', 'My dream is to visit Japan.'],
      ['Винаги съм мечтал да летя.', 'I have always dreamed of flying.', 'I have always dreamt of flying.', 'I have always dreamed of being able to fly.', '~Винаги съм мечтала да летя.'],
      ['Какво е най-голямото ти желание?', 'What is your biggest wish?', 'What is your greatest wish?', 'What is your greatest desire?', '~Какво е най-голямото ви желание?'],
      ['Надявам се, че ще дойдеш.', 'I hope you will come.', 'I hope that you will come.', 'I hope you come.', '~Надявам се, че ще дойдете.'],
      ['Желая ти късмет!', 'I wish you luck!', 'Good luck!', 'I wish you good luck!', '~Желая ви късмет!'],
      ['Мечтите понякога се сбъдват.', 'Dreams sometimes come true.', 'Sometimes dreams come true.', '=Понякога мечтите се сбъдват.'],
    ]),
    L('What would you do?', [
      ['бих', 'I would', 'would'],
      ['ако', 'if'],
      ['лотария', 'lottery'],
      ['милион', 'million'],
      ['печеля', 'to win / to earn', 'to win', 'to earn'],
      ['щастие', 'happiness / luck', 'happiness', 'luck'],
    ], [
      ['Какво би направил, ако спечелиш от лотарията?', 'What would you do if you won the lottery?', '~Какво би направила, ако спечелиш от лотарията?'],
      ['Бих пътувал по света.', 'I would travel the world.', 'I would travel around the world.', '~Бих пътувала по света.'],
      ['С един милион бих купил къща на морето.', 'With a million I would buy a house by the sea.', 'With one million I would buy a house by the sea.', 'With a million I would buy a house on the coast.', '~С един милион бих купила къща на морето.'],
      ['Ако имам време, ще ти помогна.', 'If I have time, I will help you.', 'If I have time, I will help.'],
      ['Парите не носят щастие.', 'Money does not bring happiness.', 'Money does not buy happiness.', 'Money cannot buy happiness.'],
      ['Тя печели много, но работи още повече.', 'She earns a lot, but she works even more.', 'She earns a lot but works even more.', 'She earns a lot, but works even more.'],
    ]),
    L('The future', [
      ['бъдеще', 'future'],
      ['цел', 'goal / aim / purpose', 'goal', 'aim', 'purpose', 'target'],
      ['постигам', 'to achieve / to reach', 'to achieve', 'to reach', 'to attain'],
      ['успех', 'success'],
      ['кариера', 'career'],
      ['семейство', 'family'],
    ], [
      ['Никой не знае какво ще донесе бъдещето.', 'Nobody knows what the future will bring.', 'No one knows what the future will bring.', 'Nobody knows what the future holds.'],
      ['Каква е целта ти за тази година?', 'What is your goal for this year?', 'What is your aim for this year?', '~Каква е целта ви за тази година?'],
      ['Ако работиш упорито, ще постигнеш всичко.', 'If you work hard, you will achieve everything.', 'If you work hard, you will achieve anything.', 'If you work hard you can achieve anything.'],
      ['Успехът не идва сам.', 'Success does not come by itself.', 'Success does not come on its own.', 'Success does not just happen.'],
      ['Тя избра семейството пред кариерата.', 'She chose family over career.', 'She chose her family over her career.', 'She put her family before her career.', 'She chose family over her career.'],
      ['Някой ден искам голямо семейство.', 'One day I want a big family.', 'Some day I want a big family.', 'I want a big family one day.', 'I want a large family one day.'],
    ]),
  ], { title: 'Ако спечеля', lines: [
    ['Стефан', 'Купих билет от лотарията. Тегленето е довечера.', 'I bought a lottery ticket. The draw is tonight.'],
    ['Ивана', 'И какво ще правиш, ако спечелиш?', 'And what will you do if you win?'],
    ['Стефан', 'Първо бих напуснал работа. После бих купил къща на морето.', 'First I would quit my job. Then I would buy a house by the sea.'],
    ['Ивана', 'А аз бих пътувала. Мечтата ми е да видя Япония.', 'And I would travel. My dream is to see Japan.'],
    ['Стефан', 'Ще те взема с мен. Но първо трябва да спечеля.', 'I will take you with me. But first I have to win.'],
    ['Ивана', 'Желая ти късмет! Но не напускай работа още.', 'Good luck! But do not quit your job yet.'],
  ], q: [['When is the draw?', ['Tonight', 'Tomorrow', 'Next week']], ['What would Stefan do first?', ['Quit his job', 'Buy a house', 'Travel to Japan']], ['What is Ivana\'s dream?', ['To see Japan', 'To have a house by the sea', 'To win the lottery']]] }),

  U('Telling stories', 'Accidents, surprises and what people said', `
    <h3>Reported speech</h3>
    <p>Bulgarian keeps the tense of the original words: <b>„Ще дойда.“ → Каза, че ще дойде.</b> = He said he would come. <b>„Гладен ли си?“ → Попита ме дали съм гладен.</b> = She asked if I was hungry. <b>дали</b> = whether, if.</p>
    <h3>Setting the scene</h3>
    <p>A story mixes the imperfect for the background with the aorist for events: <b>Карах към вкъщи</b> (I was driving home), <b>когато изведнъж токът спря</b> (when suddenly the power went off).</p>
    <h3>Luckily, unfortunately</h3>
    <p><b>за щастие</b> = luckily, <b>за съжаление</b> = unfortunately, <b>изведнъж</b> = suddenly, <b>накрая</b> = in the end.</p>`, [
    L('Accidents', [
      ['катастрофа', 'crash / road accident', 'crash', 'accident', 'car crash'],
      ['линейка', 'ambulance'],
      ['полиция', 'police'],
      ['ранен', 'injured / wounded', 'injured', 'wounded', 'hurt'],
      ['падам', 'to fall', 'I fall', 'fall'],
      ['изведнъж', 'suddenly / all of a sudden', 'suddenly', 'all of a sudden'],
    ], [
      ['Вчера видях катастрофа на магистралата.', 'Yesterday I saw a crash on the motorway.', 'I saw a car accident on the motorway yesterday.', 'Yesterday I saw an accident on the highway.', 'Yesterday I saw a crash on the highway.', 'Yesterday I saw an accident on the motorway.'],
      ['Някой извика линейка.', 'Someone called an ambulance.', 'Somebody called an ambulance.'],
      ['Полицията дойде след десет минути.', 'The police came ten minutes later.', 'The police arrived ten minutes later.', 'The police came after ten minutes.', 'The police arrived after ten minutes.'],
      ['За щастие никой не беше ранен.', 'Luckily, nobody was injured.', 'Fortunately, nobody was hurt.', 'Luckily nobody was hurt.', 'Fortunately no one was injured.'],
      ['Паднах по стълбите и си счупих крака.', 'I fell down the stairs and broke my leg.', 'I fell on the stairs and broke my leg.'],
      ['Изведнъж токът спря.', 'Suddenly the power went off.', 'Suddenly the electricity went out.', 'Suddenly there was a power cut.', 'Suddenly the power went out.'],
    ]),
    L('Surprises', [
      ['изненада', 'surprise'],
      ['случайно', 'by chance / by accident', 'by chance', 'by accident', 'accidentally'],
      ['късметлия', 'lucky person', 'lucky', 'lucky one'],
      ['чудо', 'miracle / wonder', 'miracle', 'wonder'],
      ['невероятен', 'incredible / unbelievable', 'incredible', 'unbelievable', 'amazing'],
      ['познавам', 'to know (a person) / to recognise', 'to know', 'to recognise', 'to recognize'],
    ], [
      ['Каква изненада!', 'What a surprise!'],
      ['Срещнах го съвсем случайно.', 'I met him completely by chance.', 'I ran into him quite by chance.', 'I met him purely by chance.', 'I met him quite by chance.'],
      ['Ти си голям късметлия!', 'You are very lucky!', 'You are a lucky man!', 'You are really lucky!', 'Lucky you!'],
      ['Истинско чудо е, че оживя.', 'It is a real miracle that he survived.', 'It is a true miracle that she survived.', 'It is a real miracle that she survived.', 'It is a true miracle that he survived.'],
      ['Историята му е невероятна.', 'His story is incredible.', 'His story is unbelievable.', 'His story is amazing.'],
      ['Не те познах с новата прическа.', 'I did not recognise you with your new haircut.', 'I did not recognize you with your new hairstyle.', 'I did not recognise you with the new haircut.', 'I did not recognize you with your new haircut.', 'I did not recognise you with your new hairstyle.'],
    ]),
    L('What people said', [
      ['питам', 'to ask (a question)', 'to ask', 'I ask'],
      ['отговарям', 'to answer / to reply', 'to answer', 'to reply'],
      ['обещавам', 'to promise', 'I promise', 'promise'],
      ['обяснявам', 'to explain', 'I explain', 'explain'],
      ['разказвам', 'to tell (a story)', 'to tell', 'to tell a story', 'to narrate'],
      ['повтарям', 'to repeat / to revise', 'to repeat', 'to revise', 'to go over'],
    ], [
      ['Тя ме попита дали съм гладен.', 'She asked me if I was hungry.', 'She asked me whether I was hungry.', '~Тя ме попита дали съм гладна.'],
      ['Той не отговори на въпроса ми.', 'He did not answer my question.', 'He did not reply to my question.'],
      ['Обеща, че ще се върне до девет.', 'He promised that he would be back by nine.', 'He promised he would be back by nine.', 'She promised she would be back by nine.', 'She promised that she would be back by nine.', 'He promised he would come back by nine.', 'She promised she would come back by nine.'],
      ['Можете ли да обясните още веднъж?', 'Can you explain once more?', 'Could you explain once more?', 'Can you explain it again?', 'Could you explain it again?', 'Can you explain again?', '~Можеш ли да обясниш още веднъж?'],
      ['Дядо обича да разказва за войната.', 'Grandpa loves telling stories about the war.', 'Grandpa likes to talk about the war.', 'Grandpa loves to tell stories about the war.', 'Grandpa likes telling stories about the war.', 'Grandpa loves talking about the war.'],
      ['Моля, повторете бавно.', 'Please repeat slowly.', 'Please say it again slowly.', 'Repeat slowly, please.', '~Моля, повтори бавно.'],
    ]),
  ], { title: 'Странна среща', lines: [
    ['Ивана', 'Няма да повярваш кого срещнах днес в метрото!', 'You will not believe who I met on the metro today!'],
    ['Мила', 'Кого?', 'Who?'],
    ['Ивана', 'Учителката ни по химия! Не я бях виждала от двайсет години.', 'Our chemistry teacher! I had not seen her for twenty years.'],
    ['Мила', 'И позна ли те?', 'And did she recognise you?'],
    ['Ивана', 'Веднага! Попита ме дали още преписвам на контролните.', 'Immediately! She asked me if I still cheat in tests.'],
    ['Мила', 'Ха! Каква изненада. И какво ѝ отговори?', 'Ha! What a surprise. And what did you answer?'],
    ['Ивана', 'Казах ѝ, че сега аз съм учителка и хващам учениците си.', 'I told her that now I am a teacher and I catch my own pupils.'],
  ], q: [['Where did Ivana meet her teacher?', ['On the metro', 'At school', 'In a shop']], ['How long since they had met?', ['Twenty years', 'Ten years', 'Two years']], ['What does Ivana do now?', ['She is a teacher', 'She is a chemist', 'She is a doctor']]] }),

  U('Advice', 'Giving advice, dealing with stress and recommendations', `
    <h3>Should: трябва, би трябвало</h3>
    <p><b>Трябва да</b> = must, need to. Softer is <b>би трябвало да</b> = should, ought to: <b>Би трябвало да почиваш повече.</b> <b>По-добре</b> + verb = you had better: <b>По-добре си легни.</b></p>
    <h3>If I were you</h3>
    <p><b>На твое място бих…</b> = If I were you, I would… (polite: <b>на ваше място</b>).</p>
    <h3>Don't!</h3>
    <p>A negative command usually takes the first verb of a pair: <b>Не се притеснявай!</b> = Do not worry! <b>Не пуши!</b> = Do not smoke! <b>Недей!</b> on its own means “Don't!”.</p>`, [
    L('Giving advice', [
      ['съвет', 'advice / piece of advice', 'advice', 'piece of advice', 'tip'],
      ['съветвам', 'to advise', 'I advise', 'advise'],
      ['препоръчвам', 'to recommend', 'I recommend', 'recommend'],
      ['място', 'place / seat / room', 'place', 'seat', 'room', 'space'],
      ['по-добре', 'better (adverb) / had better', 'better', 'had better'],
      ['опитвам', 'to try / to taste', 'to try', 'to taste', 'to attempt'],
    ], [
      ['Мога ли да ти дам един съвет?', 'Can I give you a piece of advice?', 'Can I give you some advice?', 'May I give you some advice?', 'May I give you a piece of advice?'],
      ['Съветвам те да говориш с него.', 'I advise you to talk to him.', 'I advise you to speak to him.', 'I advise you to speak with him.', 'I advise you to talk with him.'],
      ['На твое място бих отказал.', 'If I were you, I would refuse.', 'In your place I would refuse.', 'If I were you, I would say no.', '~На твое място бих отказала.'],
      ['По-добре си почини днес.', 'You had better rest today.', 'Better rest today.', 'You should rest today.', 'You had better get some rest today.'],
      ['Опитай пак!', 'Try again!', '~Опитайте пак!', '~Опитай отново!'],
      ['Препоръчвам ви този ресторант.', 'I recommend this restaurant to you.', 'I recommend this restaurant.', '~Препоръчвам ти този ресторант.'],
    ]),
    L('Dealing with stress', [
      ['стрес', 'stress'],
      ['напрежение', 'tension / pressure / voltage', 'tension', 'pressure', 'strain', 'voltage'],
      ['успокоявам се', 'to calm down', 'calm down'],
      ['дишам', 'to breathe', 'I breathe', 'breathe'],
      ['спокоен', 'calm / quiet', 'calm', 'quiet', 'relaxed'],
      ['нерви', 'nerves'],
    ], [
      ['Имам много стрес на работа.', 'I have a lot of stress at work.', 'I am under a lot of stress at work.', 'There is a lot of stress at work.'],
      ['Успокой се, всичко ще бъде наред.', 'Calm down, everything will be all right.', 'Calm down, everything will be fine.', 'Calm down, it will be all right.', 'Calm down, everything will be OK.'],
      ['Дишай дълбоко.', 'Breathe deeply.', 'Take a deep breath.', 'Breathe in deeply.', '~Дишайте дълбоко.'],
      ['Напрежението преди изпита е нормално.', 'Tension before the exam is normal.', 'The tension before an exam is normal.', 'Stress before an exam is normal.', 'Tension before an exam is normal.'],
      ['Тя винаги е спокойна.', 'She is always calm.', '=Тя е винаги спокойна.'],
      ['Нервите ми не издържат.', 'My nerves cannot take it.', 'My nerves cannot take it any more.', 'I cannot take it any more.'],
    ]),
    L('Recommendations', [
      ['препоръка', 'recommendation / reference', 'recommendation', 'reference'],
      ['полезен', 'useful / helpful / good for you', 'useful', 'helpful', 'good for you'],
      ['вреден', 'harmful / bad for you', 'harmful', 'bad for you'],
      ['навик', 'habit'],
      ['отказвам', 'to refuse / to give up', 'to refuse', 'to give up', 'to quit'],
      ['редовно', 'regularly'],
    ], [
      ['Благодаря за препоръката.', 'Thank you for the recommendation.', 'Thanks for the recommendation.'],
      ['Тази книга е много полезна.', 'This book is very useful.', 'This book is very helpful.'],
      ['Пушенето е вредно за здравето.', 'Smoking is harmful to your health.', 'Smoking is bad for your health.', 'Smoking is harmful to health.', 'Smoking is bad for you.', 'Smoking damages your health.'],
      ['Това е лош навик.', 'That is a bad habit.', 'This is a bad habit.', 'It is a bad habit.'],
      ['Баща ми най-после отказа цигарите.', 'My father finally gave up cigarettes.', 'My father finally quit smoking.', 'My dad finally gave up smoking.', 'My father finally gave up smoking.', 'My dad finally quit smoking.'],
      ['Спортувай редовно.', 'Exercise regularly.', 'Do sport regularly.', 'Do sports regularly.', '~Спортувайте редовно.'],
    ]),
  ], { title: 'Безсъние', lines: [
    ['Борис', 'Не мога да спя от седмица. Имам много стрес на работа.', 'I have not been able to sleep for a week. I have a lot of stress at work.'],
    ['Ивана', 'Пиеш ли кафе вечер?', 'Do you drink coffee in the evening?'],
    ['Борис', 'Да, три-четири чаши на ден. Иначе не издържам.', 'Yes, three or four cups a day. Otherwise I cannot cope.'],
    ['Ивана', 'На твое място бих спряла кафето след обяд.', 'If I were you, I would stop coffee after lunch.'],
    ['Борис', 'И какво друго ме съветваш?', 'And what else do you advise me?'],
    ['Ивана', 'Разходка вечер, без телефон в леглото. И говори с шефа си!', 'A walk in the evening, no phone in bed. And talk to your boss!'],
  ], q: [['What is Boris\'s problem?', ['He cannot sleep', 'He has a headache', 'He has no money']], ['How much coffee does he drink?', ['Three or four cups a day', 'One cup a day', 'None']], ['What does Ivana NOT suggest?', ['Taking pills', 'An evening walk', 'Talking to his boss']]] }),
);
Object.assign(C.gloss, {
  'търсим': '(we) look for', 'под': 'under (под наем = for rent)', 'наемът': 'the rent', 'петстотин': 'five hundred', 'месец': 'month',
  'месеца': 'months / the month', 'хазяинът': 'the landlord', 'иска': '(he, she) wants', 'прочетете': 'read!', 'договора': 'the contract',
  'го': 'him / it', 'подпишете': '(you) sign', 'напълно': 'fully / completely', 'предишните': 'the previous', 'наематели': 'tenants',
  'оставиха': '(they) left', 'кранът': 'the tap', 'капе': '(it) drips', 'отоплението': 'the heating', 'апартамента': 'the flat',
  'съседите': 'the neighbours', 'горе': 'upstairs / up', 'вдигат': '(they) raise (вдигат шум = make noise)', 'покривът': 'the roof',
  'тече': '(it) leaks / flows', 'плати': 'pay (ще плати)', 'ремонта': 'the repairs / the renovation', 'опаковахме': '(we) packed', 'кашони': 'boxes',
  'камионът': 'the lorry', 'идва': '(he, she, it) comes', 'девет': 'nine', 'тих': 'quiet', 'петия': 'the fifth', 'нанасяте': '(you) move in',
  'помогнеш': '(you) help (да помогнеш)', 'кашоните': 'the boxes', 'математика': 'maths', 'подготвиш': '(you) prepare (да се подготвиш)',
  'издържиш': '(you) pass (ще издържиш)', 'издържах': '(I) passed', 'изпита': 'the exam', 'отлична': 'excellent', 'химия': 'chemistry',
  'учителят': 'the teacher', 'хвана': '(he, she) caught', 'преписва': '(he, she) copies / cheats', 'подготвям': '(I) prepare (подготвям се)',
  'цяла': 'whole', 'записах': '(I) signed up (записах се)', 'испански': 'Spanish', 'урокът': 'the lesson', 'направи': '(you) did / do!',
  'домашното': 'the homework', 'лесно': 'easy', 'преподавателката': 'the teacher (woman)', 'испания': 'Spain', 'трае': '(it) lasts',
  'българската': 'the Bulgarian', 'толкова': 'so / that (much)', 'трудна': 'difficult', 'произношението': 'the pronunciation', 'думата': 'the word',
  'речника': 'the dictionary', 'грешки': 'mistakes', 'можеш': '(you) can', 'преведеш': '(you) translate (да преведеш)', 'научих': '(I) learned',
  'думи': 'words', 'върна': '(I) return / give back (да върна)', 'касова': 'cash (касова бележка = receipt)', 'бележка': 'note / receipt',
  'ги': 'them', 'сменя': '(I) exchange (да сменя)', 'друг': 'another / other', 'кутията': 'the box', 'повредена': 'damaged',
  'подадох': '(I) submitted / filed', 'телевизора': 'the television', 'клиентът': 'the customer', 'управителя': 'the manager',
  'обслужването': 'the service', 'ужасно': 'terrible / awful', 'сервитьорът': 'the waiter', 'очаквам': '(I) expect',
  'оплакваш': '(you) complain (се оплакваш)', 'недоволна': 'unhappy / dissatisfied', 'поръчах': '(I) ordered', 'онлайн': 'online',
  'доставката': 'the delivery', 'безплатна': 'free (of charge)', 'куриерът': 'the courier', 'сложих': '(I) put', 'неща': 'things',
  'кошницата': 'the basket', 'процента': 'percent', 'наложен': 'imposed (наложен платеж = cash on delivery)', 'платеж': 'payment',
  'рождения': 'the birth (рождения ден = the birthday)', 'поканата': 'the invitation', 'празнуваш': '(you) celebrate', 'гостите': 'the guests',
  'идват': '(they) come', 'у': "at (someone's place)", 'пак': 'again', 'карахте': '(you) argued (се карахте)', 'моя': 'my (f.)',
  'вината': 'the fault', 'крещи': 'shout!', 'спорът': 'the argument', 'продължи': '(it) continued / went on', 'исках': '(I) wanted',
  'обидя': '(I) offend / hurt (да те обидя)', 'простиш': '(you) forgive (да ми простиш)', 'влюбена': 'in love (f.)', 'него': 'him',
  'му': 'him / to him / his', 'цялото': 'the whole', 'веднъж': 'once', 'представлението': 'the performance', 'известен': 'famous / well known',
  'актрисата': 'the actress', 'излезе': '(he, she) came out', 'сцената': 'the stage', 'пиесата': 'the play', 'елин': 'Elin (Elin Pelin, writer)',
  'пелин': 'Pelin (Elin Pelin, writer)', 'господинов': 'Gospodinov (writer)', 'кратки': 'short', 'разкази': 'stories', 'научихме': '(we) learned',
  'ботев': 'Botev (poet)', 'наизуст': 'by heart', 'авторът': 'the author', 'подписва': '(he, she) signs', 'взех': '(I) took / got',
  'библиотеката': 'the library', 'напомня': '(it) reminds', 'певицата': 'the singer (woman)', 'прекрасен': 'wonderful / beautiful', 'глас': 'voice',
  'ходихме': '(we) went', 'съвременно': 'contemporary / modern', 'изкуство': 'art', 'милиони': 'millions', 'художникът': 'the artist',
  'рисува': '(he, she) paints / draws', 'само': 'only / just', 'болницата': 'the hospital', 'събираме': '(we) collect', 'дарих': '(I) donated',
  'старите': 'the old', 'дрехи': 'clothes', 'помагаме': '(we) help', 'бездомни': 'homeless / stray', 'животни': 'animals',
  'събират': '(they) collect', 'боклука': 'the rubbish', 'кметът': 'the mayor', 'обеща': '(he, she) promised', 'нов': 'new', 'парк': 'park',
  'ремонтира': '(it) repairs / repaired', 'срещаме': '(we) meet (срещаме се)', 'площада': 'the square', 'деветнайсети': 'nineteenth',
  'век': 'century', 'паметникът': 'the monument', 'триста': 'three hundred', 'хиляди': 'thousand', 'жители': 'inhabitants',
  'пуши': 'smoke (не се пуши = no smoking)', 'паркирането': 'the parking', 'снима': 'to film / take photos (да се снима)', 'платих': '(I) paid',
  'паркираш': '(you) park', 'правилата': 'the rules', 'нова': 'new', 'кола': 'car', 'всичките': 'all (of)', 'харчиш': '(you) spend', 'твърде': 'too',
  'семеен': 'family (adj.)', 'разходите': 'the costs', 'високи': 'high', 'месечната': 'the monthly', 'цените': 'the prices',
  'растат': '(they) grow / rise', 'инфлацията': 'the inflation', 'зимните': 'the winter (adj.)', 'входът': 'the entrance / the entry',
  'музея': 'the museum', 'разпродажбата': 'the sale', 'предложение': 'offer / proposal / sentence', 'изгодно': 'good value / a good deal',
  'дадеш': '(you) give (да ми дадеш)', 'взехме': '(we) took', 'жилище': 'home / housing', 'лихвата': 'the interest',
  'най-после': 'finally / at last', 'изплатих': '(I) paid off', 'дългове': 'debts', 'отпусна': '(it) granted', 'мечтата': 'the dream',
  'япония': 'Japan', 'мечтал': 'dreamed', 'летя': '(I) fly', 'най-голямото': 'the biggest', 'надявам': '(I) hope (надявам се)',
  'дойдеш': '(you) come (ще дойдеш)', 'желая': '(I) wish', 'мечтите': 'the dreams', 'понякога': 'sometimes',
  'сбъдват': '(they) come true (се сбъдват)', 'би': 'would (you, he, she)', 'направил': 'done / made (би направил = would do)',
  'спечелиш': '(you) win', 'лотарията': 'the lottery', 'пътувал': 'travelled (бих пътувал = I would travel)', 'света': 'the world',
  'купил': 'bought (бих купил = I would buy)', 'къща': 'house', 'помогна': '(I) help (ще ти помогна)', 'парите': 'the money',
  'носят': '(they) bring / carry', 'печели': '(he, she) earns / wins', 'никой': 'nobody / no one', 'знае': '(he, she) knows',
  'донесе': '(it) bring (ще донесе)', 'бъдещето': 'the future', 'целта': 'the goal', 'упорито': 'hard / persistently', 'постигнеш': '(you) achieve',
  'успехът': 'the success', 'сам': 'alone / by itself', 'избра': '(he, she) chose', 'семейството': 'the family', 'кариерата': 'the career',
  'някой': 'some / somebody (някой ден = one day)', 'магистралата': 'the motorway', 'извика': '(he, she) called / shouted',
  'полицията': 'the police', 'паднах': '(I) fell', 'стълбите': 'the stairs', 'крака': 'the leg / legs', 'токът': 'the electricity / the power',
  'спря': '(it) stopped', 'срещнах': '(I) met', 'съвсем': 'completely / quite', 'истинско': 'real / true', 'оживя': '(he, she) survived',
  'историята': 'the story / the history', 'невероятна': 'incredible', 'познах': '(I) recognised', 'прическа': 'hairstyle / haircut',
  'попита': '(he, she) asked', 'дали': 'whether / if', 'отговори': '(he, she) answered', 'въпроса': 'the question',
  'върне': '(he, she) come back (да се върне)', 'обясните': '(you) explain (да обясните)', 'обича': '(he, she) loves / likes',
  'разказва': '(he, she) tells', 'войната': 'the war', 'повторете': 'repeat!', 'бавно': 'slowly', 'дам': '(I) give (да ти дам)',
  'твое': 'your (на твое място = if I were you)', 'отказал': 'refused (бих отказал = I would refuse)', 'почини': 'rest! (си почини)',
  'опитай': 'try!', 'ви': 'you / to you (formal, plural)', 'ресторант': 'restaurant', 'успокой': 'calm! (успокой се = calm down)',
  'бъде': 'be (ще бъде = will be)', 'наред': 'all right / in order', 'дишай': 'breathe!', 'дълбоко': 'deeply', 'напрежението': 'the tension',
  'нормално': 'normal', 'спокойна': 'calm', 'нервите': 'the nerves', 'издържат': '(they) bear / hold out', 'препоръката': 'the recommendation',
  'полезна': 'useful', 'пушенето': 'smoking', 'вредно': 'harmful', 'отказа': '(he, she) gave up', 'цигарите': 'the cigarettes',
  'спортувай': 'do sport! / exercise!',
});
})();
