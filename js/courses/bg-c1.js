// OpenFluent: Bulgarian course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as bg.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bg;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>Knowing how: умея да</h3>
    <p><b>умея да</b> = I know how to, I am good at: <b>Умее да слуша.</b> = She knows how to listen. <b>мога да</b> is “I can, I am able”; <b>умея</b> is a skill.</p>
    <h3>Meeting language</h3>
    <p><b>Да минем към следващата точка.</b> = Let us move on to the next item. <b>Предлагам да отложим…</b> = I suggest we postpone… <b>Кой е „за“?</b> = Who is in favour?</p>
    <h3>Under someone: под ръководството на</h3>
    <p><b>под ръководството на</b> + person = under the leadership of. With a pronoun: <b>под негово ръководство</b>, <b>под нейно ръководство</b>.</p>`, [
    L('Managing people', [
      ['ръководство', 'management / leadership / guidance', 'management', 'leadership', 'guidance', 'manual'],
      ['подчинен', 'subordinate'],
      ['делегирам', 'to delegate', 'I delegate', 'delegate'],
      ['мотивирам', 'to motivate', 'I motivate', 'motivate'],
      ['екип', 'team / crew', 'team', 'crew'],
      ['обратна връзка', 'feedback'],
    ], [
      ['Добрият ръководител умее да делегира.', 'A good manager knows how to delegate.', 'A good leader knows how to delegate.', 'A good leader can delegate.', 'A good manager can delegate.'],
      ['Подчинените му го уважават.', 'His subordinates respect him.', 'His staff respect him.', 'His team respects him.'],
      ['Как мотивирате екипа си?', 'How do you motivate your team?', '~Как мотивираш екипа си?'],
      ['Под негово ръководство фирмата удвои печалбата си.', 'Under his leadership the company doubled its profit.', 'Under his management the company doubled its profits.', 'Under his leadership, the company doubled its profit.', 'Under his leadership the company doubled its profits.'],
      ['Редовната обратна връзка е ключова.', 'Regular feedback is key.', 'Regular feedback is crucial.', 'Regular feedback is essential.'],
      ['Не мога да свърша всичко сам, трябва да делегирам.', 'I cannot do everything myself, I have to delegate.', 'I cannot do it all alone, I need to delegate.', 'I cannot do everything by myself, I have to delegate.', '~Не мога да свърша всичко сама, трябва да делегирам.'],
    ]),
    L('Meetings', [
      ['дневен ред', 'agenda'],
      ['протокол', 'minutes (of a meeting) / protocol', 'minutes', 'protocol', 'record'],
      ['точка', 'point / item / full stop', 'point', 'item', 'full stop', 'dot'],
      ['заседание', 'meeting / session (formal)', 'meeting', 'session', 'sitting'],
      ['обсъждам', 'to discuss', 'I discuss', 'discuss'],
      ['отлагам', 'to postpone / to put off', 'to postpone', 'to put off', 'to delay'],
    ], [
      ['Каква е първата точка от дневния ред?', 'What is the first item on the agenda?', 'What is the first point on the agenda?'],
      ['Кой ще води протокола?', 'Who will take the minutes?', 'Who is taking the minutes?', 'Who will keep the minutes?'],
      ['Заседанието беше отложено за следващата седмица.', 'The meeting was postponed until next week.', 'The meeting has been postponed to next week.', 'The session was postponed until next week.', 'The meeting was put off until next week.', 'The meeting was postponed to next week.'],
      ['Трябва да обсъдим бюджета.', 'We need to discuss the budget.', 'We have to discuss the budget.', 'We must discuss the budget.'],
      ['Предлагам да отложим решението.', 'I suggest we postpone the decision.', 'I propose that we postpone the decision.', 'I suggest postponing the decision.', 'I propose we postpone the decision.'],
      ['Да минем към следващата точка.', "Let's move on to the next item.", "Let's move on to the next point.", "Let's go on to the next item."],
    ]),
    L('Decisions', [
      ['стратегия', 'strategy'],
      ['приоритет', 'priority'],
      ['колебая се', 'to hesitate / to waver', 'to hesitate', 'to waver', 'to be undecided'],
      ['окончателен', 'final / definitive', 'final', 'definitive', 'definite'],
      ['последствие', 'consequence'],
      ['поемам', 'to take on / to assume', 'to take on', 'to assume', 'to accept', 'to take'],
    ], [
      ['Окончателното решение е на директора.', 'The final decision is up to the director.', 'The final decision rests with the director.', "The final decision is the director's.", 'The final decision lies with the director.'],
      ['Каква е стратегията ни за следващите пет години?', 'What is our strategy for the next five years?'],
      ['Сигурността е нашият най-голям приоритет.', 'Safety is our top priority.', 'Security is our biggest priority.', 'Safety is our highest priority.', 'Security is our top priority.', 'Safety is our biggest priority.'],
      ['Не се колебайте да ме попитате.', 'Do not hesitate to ask me.', 'Feel free to ask me.', '~Не се колебай да ме попиташ.'],
      ['Всяко решение има своите последствия.', 'Every decision has its consequences.', 'Each decision has its consequences.', 'Every decision has consequences.'],
      ['Поемам пълна отговорност за грешката.', 'I take full responsibility for the mistake.', 'I accept full responsibility for the mistake.', 'I take full responsibility for the error.'],
    ]),
  ], { title: 'Трудното решение', lines: [
    ['Директорката', 'Колеги, първата точка от дневния ред е закриването на клона във Видин.', 'Colleagues, the first item on the agenda is closing the branch in Vidin.'],
    ['Пламен', 'Предлагам да отложим решението. Там работят двайсет души.', 'I suggest we postpone the decision. Twenty people work there.'],
    ['Директорката', 'Отлагаме го от година. Клонът губи пари всеки месец.', 'We have been postponing it for a year. The branch loses money every month.'],
    ['Пламен', 'А ако преместим част от хората в Плевен?', 'And what if we move some of the people to Pleven?'],
    ['Директорката', 'Колко от тях биха се преместили?', 'How many of them would move?'],
    ['Пламен', 'Говорих с тях. Поне половината са съгласни.', 'I talked to them. At least half agree.'],
    ['Директорката', 'Добре. Тогава закриваме клона, но предлагаме работа в Плевен на всички.', 'All right. Then we close the branch, but we offer everyone a job in Pleven.'],
    ['Пламен', 'Това е решение, с което мога да живея.', 'That is a decision I can live with.'],
  ], q: [['Which branch might close?', ['Vidin', 'Pleven', 'Sofia']], ['How many people work there?', ['Twenty', 'Two hundred', 'Ten']], ['What is decided?', ['Close it but offer jobs in Pleven', 'Keep it open', 'Postpone for another year']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Although: макар че, въпреки че</h3>
    <p><b>макар че</b> and <b>въпреки че</b> both mean “although”. <b>макар и</b> + adjective is shorter and more literary: <b>макар и малък</b> = though small.</p>
    <h3>No matter how: колкото и да</h3>
    <p><b>колкото и да</b> + verb = however much: <b>Колкото и да се опитваш, няма да го убедиш.</b> In the same way: <b>каквото и да кажеш</b> = whatever you say, <b>където и да отидеш</b> = wherever you go.</p>
    <h3>Rhetorical questions</h3>
    <p><b>Нима</b> opens a question that expects “no”: <b>Нима не виждаш?</b> = Can you really not see? <b>Нали</b> expects “yes”: <b>Нали си съгласен?</b></p>`, [
    L('Arguing a case', [
      ['убеждавам', 'to persuade / to convince', 'to persuade', 'to convince'],
      ['довод', 'ground / reason (in an argument)', 'ground', 'reason', 'argument'],
      ['основателен', 'well-founded / justified', 'well-founded', 'justified', 'valid', 'legitimate'],
      ['позовавам се', 'to refer to / to invoke', 'to refer to', 'to invoke', 'to cite'],
      ['подкрепям', 'to support / to back', 'to support', 'to back'],
      ['опровергавам', 'to refute / to disprove', 'to refute', 'to disprove', 'to deny'],
    ], [
      ['Опитах се да го убедя, но не успях.', 'I tried to persuade him, but I failed.', 'I tried to convince him but failed.', 'I tried to convince him, but I did not succeed.', 'I tried to persuade him but failed.'],
      ['Доводите ви не са основателни.', 'Your arguments are not well-founded.', 'Your arguments are unfounded.', 'Your reasons are not justified.', 'Your arguments are not justified.'],
      ['Позовавам се на член пети от договора.', 'I refer to article five of the contract.', 'I am referring to article five of the contract.', 'I invoke article five of the contract.'],
      ['Подкрепям предложението изцяло.', 'I fully support the proposal.', 'I support the proposal completely.', 'I support the proposal entirely.', '=Изцяло подкрепям предложението.'],
      ['Данните опровергават тезата му.', 'The data refute his thesis.', 'The data disprove his claim.', 'The data contradict his thesis.', 'The data disprove his thesis.'],
      ['Тревогите на жителите са основателни.', "The residents' concerns are justified.", "The residents' worries are well-founded.", "The residents' fears are justified."],
    ]),
    L('Rhetoric', [
      ['реч', 'speech'],
      ['оратор', 'speaker / orator', 'speaker', 'orator'],
      ['публика', 'audience / public', 'audience', 'public', 'crowd'],
      ['убедителен', 'convincing / persuasive', 'convincing', 'persuasive'],
      ['риторичен', 'rhetorical'],
      ['внушавам', 'to suggest / to instil / to make (someone) believe', 'to suggest', 'to instil', 'to imply'],
    ], [
      ['Речта му трогна всички.', 'His speech moved everyone.', 'His speech touched everyone.', 'His speech moved everybody.'],
      ['Тя е роден оратор.', 'She is a born speaker.', 'She is a born orator.', 'She is a natural speaker.'],
      ['Публиката стана на крака.', 'The audience stood up.', 'The audience rose to its feet.', 'The audience got to its feet.', 'The audience rose to their feet.'],
      ['Аргументите ѝ бяха много убедителни.', 'Her arguments were very convincing.', 'Her arguments were very persuasive.'],
      ['Това е риторичен въпрос.', 'That is a rhetorical question.', 'It is a rhetorical question.', 'This is a rhetorical question.'],
      ['Рекламата ни внушава, че имаме нужда от това.', 'Advertising makes us believe that we need it.', 'Advertising suggests to us that we need it.', 'The advert makes us think we need this.', 'Advertising makes us believe we need it.'],
    ]),
    L('Conceding a point', [
      ['признавам', 'to admit / to recognise', 'to admit', 'to recognise', 'to recognize', 'to confess'],
      ['донякъде', 'to some extent / partly', 'to some extent', 'partly', 'somewhat'],
      ['безспорно', 'undeniably / indisputably', 'undeniably', 'indisputably', 'undoubtedly', 'unquestionably'],
      ['действително', 'indeed / really / actually', 'indeed', 'really', 'actually', 'truly'],
      ['макар че', 'although / even though', 'although', 'even though', 'though'],
      ['уговорка', 'reservation / proviso / arrangement', 'reservation', 'proviso', 'arrangement'],
    ], [
      ['Признавам, че сгреших.', 'I admit that I was wrong.', 'I admit I was wrong.', 'I admit that I made a mistake.', 'I admit I made a mistake.'],
      ['Донякъде сте прав.', 'You are right to some extent.', 'To some extent you are right.', 'You are partly right.', '~Донякъде си прав.', '~Донякъде сте права.', '~Донякъде си права.'],
      ['Безспорно това е най-добрият вариант.', 'This is undeniably the best option.', 'Undoubtedly, this is the best option.', 'This is indisputably the best option.', 'Undeniably, this is the best option.'],
      ['Действително цените са високи, но и качеството е такова.', 'Indeed, the prices are high, but so is the quality.', 'It is true that the prices are high, but so is the quality.', 'Prices are indeed high, but so is the quality.'],
      ['Макар че не съм съгласен, ще го приема.', 'Although I do not agree, I will accept it.', 'Even though I disagree, I will accept it.', 'Although I disagree, I will accept it.', 'Even though I do not agree, I will accept it.', '~Макар че не съм съгласна, ще го приема.'],
      ['Приемам, но с една уговорка.', 'I accept, but with one reservation.', 'I accept, but on one condition.', 'I agree, but with one proviso.', 'I accept, with one reservation.'],
    ]),
  ], { title: 'Паркът или паркингът', lines: [
    ['Кметът', 'Новият паркинг ще реши проблема с колите в центъра. Това е безспорно.', 'The new car park will solve the problem of cars in the centre. That is beyond dispute.'],
    ['Десислава', 'Нима? А къде ще играят децата, след като унищожите парка?', 'Really? And where will the children play once you destroy the park?'],
    ['Кметът', 'Донякъде сте права. Но хората искат да паркират.', 'You are right to some extent. But people want to park.'],
    ['Десислава', 'Хората искат и да дишат. Имаме подписи от три хиляди жители.', 'People also want to breathe. We have signatures from three thousand residents.'],
    ['Кметът', 'Признавам, че не очаквах толкова силна реакция.', 'I admit I did not expect such a strong reaction.'],
    ['Десислава', 'Предлагаме паркингът да е подземен, а паркът да остане отгоре.', 'We propose that the car park be underground and the park stay on top.'],
    ['Кметът', 'Това ще струва двойно повече.', 'That will cost twice as much.'],
    ['Десислава', 'Колкото и да струва, ще струва по-малко от един изгубен парк.', 'Whatever it costs, it will cost less than a lost park.'],
  ], q: [['What does the mayor want to build?', ['A car park', 'A school', 'A shopping centre']], ['How many signatures do the residents have?', ['Three thousand', 'Three hundred', 'Thirty thousand']], ['What does Desislava propose?', ['An underground car park under the park', 'No car park at all', 'A car park outside the city']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official style</h3>
    <p>Formal Bulgarian loves nouns in <b>-не</b> and <b>-ние</b>: <b>подаване на заявление</b> (submitting an application), <b>издаване на удостоверение</b>. It also uses the passive with <b>се</b>: <b>Удостоверението се издава в срок от седем дни.</b></p>
    <h3>Linking words in letters</h3>
    <p><b>относно</b> = regarding, <b>съгласно</b> = in accordance with, <b>с оглед на</b> = in view of, <b>във връзка с</b> = in connection with, <b>горепосоченият</b> = the above-mentioned.</p>
    <h3>Writing to someone</h3>
    <p>A formal letter opens with <b>Уважаеми господин…</b> or <b>Уважаема госпожо…</b> and closes with <b>С уважение</b>. In letters, polite <b>Вие, Ви, Вашият</b> are often written with a capital.</p>`, [
    L('Bureaucracy', [
      ['документ', 'document'],
      ['удостоверение', 'certificate'],
      ['заявление', 'application (form) / statement', 'application', 'application form', 'statement'],
      ['гише', 'counter / window (in an office)', 'counter', 'window', 'desk'],
      ['служител', 'clerk / official / employee', 'clerk', 'official', 'employee', 'officer'],
      ['бюрокрация', 'bureaucracy / red tape', 'bureaucracy', 'red tape'],
    ], [
      ['Трябват ми още три документа.', 'I need three more documents.', 'I still need three documents.', 'I need another three documents.'],
      ['Подайте заявлението на гише номер четири.', 'Submit the application at counter number four.', 'Hand in the application at window number four.', 'Submit the application form at counter four.', 'Submit the application at counter four.'],
      ['Удостоверението се издава в срок от седем дни.', 'The certificate is issued within seven days.', 'The certificate will be issued within seven days.'],
      ['Служителката ме прати на друго гише.', 'The clerk sent me to another counter.', 'The official sent me to a different window.', 'The clerk sent me to a different counter.'],
      ['Бюрокрацията в тази държава е безкрайна.', 'The bureaucracy in this country is endless.', 'Bureaucracy in this country is endless.', 'The red tape in this country is endless.'],
      ['Попълнихте ли всички документи?', 'Have you filled in all the documents?', 'Did you fill in all the documents?', 'Have you completed all the documents?', 'Have you filled out all the documents?'],
    ]),
    L('Regulations', [
      ['наредба', 'regulation / ordinance (by-law)', 'regulation', 'ordinance', 'by-law', 'decree'],
      ['разпоредба', 'provision (of a law) / rule', 'provision', 'rule', 'clause'],
      ['изменение', 'amendment / alteration', 'amendment', 'alteration', 'modification'],
      ['влизам в сила', 'to come into force / to take effect', 'to come into force', 'to take effect'],
      ['задължителен', 'compulsory / mandatory / binding', 'compulsory', 'mandatory', 'binding', 'obligatory'],
      ['спазвам', 'to observe / to comply with / to keep to', 'to observe', 'to comply with', 'to keep to', 'to obey', 'to follow'],
    ], [
      ['Новата наредба влиза в сила от първи януари.', 'The new regulation comes into force on the first of January.', 'The new ordinance comes into force on January the first.', 'The new regulation takes effect on the first of January.', 'The new regulation comes into force on January the first.'],
      ['Разпоредбите на закона са ясни.', 'The provisions of the law are clear.', 'The legal provisions are clear.'],
      ['Парламентът прие изменения в закона.', 'Parliament adopted amendments to the law.', 'Parliament passed amendments to the law.', 'The parliament adopted amendments to the law.', 'Parliament has passed amendments to the law.'],
      ['Носенето на маска беше задължително.', 'Wearing a mask was compulsory.', 'Wearing a mask was mandatory.', 'Wearing masks was compulsory.'],
      ['Всички трябва да спазват правилата.', 'Everyone must comply with the rules.', 'Everyone has to observe the rules.', 'Everyone must follow the rules.', 'Everyone must obey the rules.', 'Everybody must follow the rules.'],
      ['Задължително ли е да присъствам?', 'Is it compulsory for me to attend?', 'Do I have to be present?', 'Is my attendance compulsory?', 'Is it mandatory for me to attend?', 'Do I have to attend?'],
    ]),
    L('Official language', [
      ['съгласно', 'in accordance with / pursuant to', 'in accordance with', 'pursuant to', 'according to', 'under'],
      ['относно', 'regarding / concerning', 'regarding', 'concerning', 'about', 're'],
      ['уважаеми', 'dear (in a formal letter) / respected', 'dear', 'respected'],
      ['с оглед на', 'in view of / with a view to', 'in view of', 'with a view to', 'given'],
      ['прилагам', 'to attach / to enclose / to apply', 'to attach', 'to enclose', 'to apply'],
      ['горепосочен', 'above-mentioned / aforementioned', 'above-mentioned', 'aforementioned', 'above'],
    ], [
      ['Уважаеми господин Иванов, пиша Ви относно Вашето писмо от десети май.', 'Dear Mr Ivanov, I am writing to you regarding your letter of the tenth of May.', 'Dear Mr Ivanov, I am writing to you about your letter of May the tenth.', 'Dear Mr Ivanov, I am writing regarding your letter of the tenth of May.', 'Dear Mr Ivanov, I am writing to you concerning your letter of the tenth of May.'],
      ['Съгласно член десети служителят има право на отпуск.', 'In accordance with article ten, the employee is entitled to leave.', 'According to article ten, the employee has the right to leave.', 'Under article ten, the employee is entitled to leave.', 'Under article ten the employee has the right to leave.'],
      ['Прилагам копие от договора.', 'I attach a copy of the contract.', 'I enclose a copy of the contract.', 'Please find attached a copy of the contract.', 'Attached is a copy of the contract.'],
      ['С оглед на горепосоченото молбата Ви се отхвърля.', 'In view of the above, your request is rejected.', 'In view of the above, your application is refused.', 'In view of the above, your request is denied.', 'In view of the above, your application is rejected.'],
      ['Относно срещата: ще бъде в петък.', 'Regarding the meeting: it will be on Friday.', 'About the meeting: it will be on Friday.', 'Concerning the meeting: it will be on Friday.', 'As for the meeting, it will be on Friday.'],
      ['С уважение, Мария Петрова.', 'Yours sincerely, Maria Petrova.', 'Kind regards, Maria Petrova.', 'Best regards, Maria Petrova.', 'Yours faithfully, Maria Petrova.', 'Sincerely, Maria Petrova.'],
    ]),
  ], { title: 'Едно удостоверение', lines: [
    ['Георги', 'Добър ден. Трябва ми удостоверение за адресна регистрация.', 'Good afternoon. I need a certificate of address registration.'],
    ['Служителката', 'Попълнете това заявление и елате пак на това гише.', 'Fill in this application and come back to this counter.'],
    ['Георги', 'Готово. Може ли да го взема днес?', 'Done. Can I collect it today?'],
    ['Служителката', 'Не. Удостоверението се издава в срок от три работни дни.', 'No. The certificate is issued within three working days.'],
    ['Георги', 'Но на сайта пише, че може и по електронен път.', 'But the website says it can also be done online.'],
    ['Служителката', 'Може, ако имате електронен подпис.', 'It can, if you have an electronic signature.'],
    ['Георги', 'А къде се вади електронен подпис?', 'And where do you get an electronic signature?'],
    ['Служителката', 'За това ви трябва… удостоверение за адресна регистрация.', 'For that you need… a certificate of address registration.'],
  ], q: [['What does Georgi need?', ['A certificate of address registration', 'A passport', 'A driving licence']], ['How long does it take to issue?', ['Three working days', 'One hour', 'Two weeks']], ['Why is the ending funny?', ['He needs the same certificate to get the e-signature', 'The office is closed', 'The clerk is his sister']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>Feelings that happen to you</h3>
    <p>Many states use a dative and <b>се</b>: <b>Спи ми се.</b> = I feel sleepy. <b>Яде ми се нещо сладко.</b> = I fancy something sweet. <b>Не ми се ходи.</b> = I do not feel like going. <b>Иска ми се да…</b> = I would like to…</p>
    <h3>The more…, the more…</h3>
    <p><b>колкото повече…, толкова повече…</b>: <b>Колкото повече мислиш, толкова по-зле ти става.</b> = The more you think, the worse you feel.</p>
    <h3>Not … but</h3>
    <p><b>не…, а…</b> corrects something: <b>Депресията не е слабост, а болест.</b> <b>Но</b> would only add a contrast.</p>`, [
    L('Psychology', [
      ['психология', 'psychology'],
      ['психолог', 'psychologist'],
      ['подсъзнание', 'the subconscious', 'subconscious', 'unconscious'],
      ['тревожност', 'anxiety'],
      ['депресия', 'depression'],
      ['терапия', 'therapy'],
    ], [
      ['Учи психология в Софийския университет.', 'She studies psychology at Sofia University.', 'He studies psychology at Sofia University.', 'She is studying psychology at Sofia University.', 'He is studying psychology at Sofia University.'],
      ['Ходенето при психолог вече не е срамно.', 'Going to a psychologist is no longer shameful.', 'Seeing a psychologist is no longer something to be ashamed of.', 'Going to a psychologist is not shameful any more.', 'Seeing a psychologist is no longer shameful.'],
      ['Страховете ни често идват от подсъзнанието.', 'Our fears often come from the subconscious.', 'Our fears often come from our subconscious.'],
      ['Тревожността е най-честото психично разстройство.', 'Anxiety is the most common mental disorder.', 'Anxiety is the most common mental illness.'],
      ['Депресията не е слабост, а болест.', 'Depression is not a weakness but an illness.', 'Depression is not a weakness, it is an illness.', 'Depression is not weakness but a disease.', 'Depression is not a weakness but a disease.'],
      ['Терапията ми помогна много.', 'The therapy helped me a lot.', 'Therapy helped me a lot.', 'Therapy has helped me a lot.', 'The therapy helped me a great deal.'],
    ]),
    L('Emotions', [
      ['емоция', 'emotion'],
      ['гняв', 'anger / rage', 'anger', 'rage', 'fury'],
      ['завист', 'envy / jealousy', 'envy', 'jealousy'],
      ['срам', 'shame / embarrassment', 'shame', 'embarrassment'],
      ['облекчение', 'relief'],
      ['самота', 'loneliness / solitude', 'loneliness', 'solitude'],
    ], [
      ['Не умее да контролира емоциите си.', 'He cannot control his emotions.', 'She does not know how to control her emotions.', 'He does not know how to control his emotions.', 'She cannot control her emotions.'],
      ['Гневът е лош съветник.', 'Anger is a bad adviser.', 'Anger is a poor counsellor.', 'Anger is a bad advisor.'],
      ['Завистта разяжда човека отвътре.', 'Envy eats a person up from the inside.', 'Envy eats you up from within.', 'Envy consumes a person from within.', 'Envy eats away at a person from the inside.'],
      ['Изчерви се от срам.', 'She blushed with shame.', 'He blushed with shame.', 'He went red with shame.', 'She went red with shame.', 'She blushed with embarrassment.'],
      ['Почувствах огромно облекчение.', 'I felt enormous relief.', 'I felt a huge relief.', 'I felt huge relief.', 'I felt a great sense of relief.', 'I felt immense relief.'],
      ['Самотата е болест на модерния свят.', 'Loneliness is a disease of the modern world.', 'Loneliness is an illness of the modern world.', 'Loneliness is the disease of the modern world.'],
    ]),
    L('Behaviour', [
      ['поведение', 'behaviour / conduct', 'behaviour', 'behavior', 'conduct'],
      ['реагирам', 'to react / to respond', 'to react', 'to respond'],
      ['постъпка', 'deed / act / action', 'deed', 'act', 'action'],
      ['характер', 'character / personality / nature', 'character', 'personality', 'nature', 'temper'],
      ['импулсивен', 'impulsive'],
      ['съзнателно', 'consciously / deliberately', 'consciously', 'deliberately', 'on purpose'],
    ], [
      ['Поведението му беше неприемливо.', 'His behaviour was unacceptable.', 'His behavior was unacceptable.', 'His conduct was unacceptable.'],
      ['Как реагира тя, когато ѝ каза?', 'How did she react when you told her?', 'How did she respond when you told her?'],
      ['Това беше благородна постъпка.', 'That was a noble deed.', 'That was a noble act.', 'It was a noble thing to do.', 'That was a noble thing to do.'],
      ['Има силен характер.', 'She has a strong character.', 'He has a strong character.', 'He has a strong personality.', 'She has a strong personality.'],
      ['Понякога съм твърде импулсивна.', 'Sometimes I am too impulsive.', 'I am sometimes too impulsive.', '~Понякога съм твърде импулсивен.'],
      ['Съзнателно избрах да не отговоря.', 'I deliberately chose not to answer.', 'I consciously chose not to reply.', 'I chose not to answer on purpose.', 'I consciously chose not to answer.', 'I deliberately chose not to reply.'],
    ]),
  ], { title: 'При психолога', lines: [
    ['Психоложката', 'Казахте, че напоследък не ви се излиза от вкъщи.', 'You said that lately you do not feel like leaving the house.'],
    ['Виктор', 'Да. Не ми се говори с хора. Само ми се спи.', 'Yes. I do not feel like talking to people. I just feel like sleeping.'],
    ['Психоложката', 'Откога е така?', 'How long has it been like this?'],
    ['Виктор', 'Откакто ме съкратиха. Срам ме е да кажа на родителите си.', 'Since I was made redundant. I am ashamed to tell my parents.'],
    ['Психоложката', 'Срамът е нормална емоция. Но не сте виновен вие, а фирмата.', 'Shame is a normal emotion. But it is not you who is to blame, it is the company.'],
    ['Виктор', 'Знам го с ума си, но не го чувствам.', 'I know it with my head, but I do not feel it.'],
    ['Психоложката', 'Това е честото противоречие между разума и чувствата. Ще работим по него.', 'That is the common conflict between reason and feelings. We will work on it.'],
    ['Виктор', 'Колкото по-скоро, толкова по-добре.', 'The sooner, the better.'],
  ], q: [['What has Viktor been feeling?', ['He does not want to go out or talk', 'He is angry all the time', 'He cannot stop working']], ['When did it start?', ['When he lost his job', 'When he moved house', 'After a holiday']], ['What is he ashamed of?', ['Telling his parents', 'His new job', 'His illness']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Both … and: и… и…</h3>
    <p><b>и… и…</b> = both… and: <b>Има и предимства, и недостатъци.</b> The negative is <b>нито… нито…</b> = neither… nor.</p>
    <h3>News passives</h3>
    <p>Reports use the passive a lot: <b>Веригите за доставки бяха прекъснати.</b> = Supply chains were disrupted. <b>Бяха наложени санкции.</b> = Sanctions were imposed.</p>
    <h3>Dates in words</h3>
    <p>Years are read as ordinals: <b>две хиляди и седма година</b> = 2007. “Since 2007” is <b>от две хиляди и седма година</b>.</p>`, [
    L('Globalisation', [
      ['глобализация', 'globalisation / globalization', 'globalisation', 'globalization'],
      ['търговия', 'trade / commerce', 'trade', 'commerce'],
      ['внос', 'import / imports', 'import', 'imports'],
      ['верига', 'chain'],
      ['зависимост', 'dependence / addiction', 'dependence', 'dependency', 'addiction'],
      ['световен', 'world / global / worldwide', 'world', 'global', 'worldwide'],
    ], [
      ['Глобализацията има и предимства, и недостатъци.', 'Globalisation has both advantages and disadvantages.', 'Globalization has both advantages and drawbacks.', 'Globalisation has advantages and disadvantages.', 'Globalization has both advantages and disadvantages.'],
      ['Международната търговия се забави.', 'International trade has slowed down.', 'International trade slowed down.', 'International trade has slowed.'],
      ['Вносът от Китай расте.', 'Imports from China are growing.', 'Imports from China are rising.', 'Imports from China are increasing.'],
      ['Веригите за доставки бяха прекъснати.', 'Supply chains were disrupted.', 'The supply chains were interrupted.', 'Supply chains have been disrupted.', 'The supply chains were disrupted.'],
      ['Зависимостта от руския газ беше голяма.', 'The dependence on Russian gas was great.', 'Dependence on Russian gas was high.', 'Dependence on Russian gas was huge.', 'The dependence on Russian gas was huge.'],
      ['Това е световен проблем.', 'This is a global problem.', 'This is a world problem.', 'It is a global problem.', 'It is a worldwide problem.'],
    ]),
    L('Geopolitics', [
      ['съюз', 'union / alliance', 'union', 'alliance'],
      ['съюзник', 'ally'],
      ['санкции', 'sanctions'],
      ['влияние', 'influence'],
      ['сила', 'force / strength / power', 'force', 'strength', 'power'],
      ['сигурност', 'security / safety / certainty', 'security', 'safety', 'certainty'],
    ], [
      ['България е член на Европейския съюз от две хиляди и седма година.', 'Bulgaria has been a member of the European Union since two thousand and seven.', 'Bulgaria has been a member of the European Union since 2007.', 'Bulgaria has been in the European Union since 2007.'],
      ['Двете страни са стари съюзници.', 'The two countries are old allies.', 'The two countries are long-standing allies.'],
      ['Съюзът наложи нови санкции.', 'The union imposed new sanctions.', 'The Union has imposed new sanctions.', 'The alliance imposed new sanctions.'],
      ['Влиянието на Китай в региона расте.', "China's influence in the region is growing.", 'The influence of China in the region is growing.', "China's influence in the region is increasing."],
      ['Конфликтите не се решават със сила.', 'Conflicts are not resolved by force.', 'Conflicts cannot be solved by force.', 'Conflicts are not solved with force.', 'Conflicts are not solved by force.'],
      ['Енергийната сигурност е приоритет.', 'Energy security is a priority.'],
    ]),
    L('International relations', [
      ['дипломат', 'diplomat'],
      ['посолство', 'embassy'],
      ['преговори', 'negotiations / talks', 'negotiations', 'talks'],
      ['споразумение', 'agreement / accord / deal', 'agreement', 'accord', 'deal', 'treaty'],
      ['суверенитет', 'sovereignty'],
      ['мир', 'peace / world', 'peace', 'world'],
    ], [
      ['Посолството е затворено в неделя.', 'The embassy is closed on Sundays.', 'The embassy is closed on Sunday.'],
      ['Опитен дипломат води преговорите.', 'An experienced diplomat is leading the negotiations.', 'An experienced diplomat leads the talks.', 'An experienced diplomat is conducting the negotiations.', 'An experienced diplomat is leading the talks.'],
      ['Преговорите продължиха цяла нощ.', 'The negotiations continued all night.', 'The talks went on all night.', 'The negotiations lasted all night.', 'The talks lasted all night.'],
      ['Двете страни подписаха споразумение.', 'The two countries signed an agreement.', 'The two sides signed an agreement.', 'Both countries signed an agreement.', 'Both sides signed an agreement.'],
      ['Всяка държава пази суверенитета си.', 'Every state protects its sovereignty.', 'Each country guards its sovereignty.', 'Every country protects its sovereignty.', 'Every state guards its sovereignty.'],
      ['Мирът е по-ценен от всичко.', 'Peace is more precious than anything.', 'Peace is more valuable than anything.', 'Peace is worth more than anything.'],
    ]),
  ], { title: 'Срещата на върха', lines: [
    ['Репортерката', 'Добър вечер от Брюксел, където преговорите продължават вече дванайсет часа.', 'Good evening from Brussels, where the negotiations have now been going on for twelve hours.'],
    ['Водещият', 'Има ли шанс за споразумение тази нощ?', 'Is there a chance of an agreement tonight?'],
    ['Репортерката', 'Дипломатите са предпазливи. Две държави все още са против.', 'The diplomats are cautious. Two countries are still against it.'],
    ['Водещият', 'Какъв е основният спорен въпрос?', 'What is the main point of dispute?'],
    ['Репортерката', 'Енергийната сигурност. Някои страни зависят почти изцяло от внос.', 'Energy security. Some countries depend almost entirely on imports.'],
    ['Водещият', 'А каква е позицията на България?', 'And what is Bulgaria\'s position?'],
    ['Репортерката', 'Българската делегация подкрепя компромиса, но иска гаранции за цените.', 'The Bulgarian delegation supports the compromise but wants guarantees on prices.'],
    ['Водещият', 'Благодаря. Ще се свържем с теб отново, когато има новини.', 'Thank you. We will come back to you when there is news.'],
  ], q: [['Where are the negotiations?', ['In Brussels', 'In Sofia', 'In Berlin']], ['What is the main point of dispute?', ['Energy security', 'Migration', 'Trade with China']], ['What does Bulgaria want?', ['Guarantees on prices', 'More sanctions', 'To leave the talks']]] }),

  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>Data is plural</h3>
    <p><b>данни</b> (data) is always plural: <b>Данните са новото злато.</b> <b>личните данни</b> = personal data.</p>
    <h3>Should the state…?</h3>
    <p><b>Трябва ли</b> + <b>да</b> asks about duty: <b>Трябва ли държавата да регулира интернет?</b> = Should the state regulate the internet?</p>
    <h3>Without your consent</h3>
    <p><b>без</b> + noun, <b>без да</b> + verb: <b>без ваше съгласие</b> = without your consent; <b>без да питат</b> = without asking.</p>`, [
    L('Artificial intelligence', [
      ['изкуствен интелект', 'artificial intelligence', 'AI'],
      ['алгоритъм', 'algorithm'],
      ['данни', 'data'],
      ['автоматизация', 'automation'],
      ['робот', 'robot'],
      ['обучавам', 'to train / to teach', 'to train', 'to teach', 'to educate'],
    ], [
      ['Изкуственият интелект променя всичко.', 'Artificial intelligence is changing everything.', 'Artificial intelligence changes everything.', 'AI is changing everything.'],
      ['Алгоритъмът решава какво виждаме.', 'The algorithm decides what we see.', 'The algorithm determines what we see.'],
      ['Данните са новото злато.', 'Data is the new gold.', 'Data are the new gold.'],
      ['Автоматизацията ще унищожи много работни места.', 'Automation will destroy many jobs.', 'Automation will wipe out many jobs.', 'Automation will kill many jobs.', 'Automation will destroy a lot of jobs.'],
      ['Роботите вече работят в склада.', 'Robots already work in the warehouse.', 'The robots are already working in the warehouse.', 'Robots are already working in the warehouse.'],
      ['Моделът е обучен на милиони текстове.', 'The model was trained on millions of texts.', 'The model has been trained on millions of texts.'],
    ]),
    L('Privacy', [
      ['поверителност', 'privacy / confidentiality', 'privacy', 'confidentiality'],
      ['личен', 'personal / private', 'personal', 'private'],
      ['наблюдение', 'surveillance / observation', 'surveillance', 'observation', 'monitoring'],
      ['съгласие', 'consent / agreement', 'consent', 'agreement', 'permission'],
      ['изтичане', 'leak / leakage', 'leak', 'leakage', 'breach'],
      ['криптиране', 'encryption'],
    ], [
      ['Ценя поверителността си.', 'I value my privacy.'],
      ['Това са лични данни.', 'This is personal data.', 'These are personal data.', 'That is personal data.'],
      ['Камерите позволяват масово наблюдение.', 'The cameras allow mass surveillance.', 'Cameras make mass surveillance possible.', 'The cameras enable mass surveillance.', 'Cameras allow mass surveillance.'],
      ['Без ваше съгласие не можем да използваме снимката.', 'Without your consent we cannot use the photo.', 'We cannot use the photo without your consent.', 'Without your consent, we cannot use the picture.', 'Without your consent we cannot use the picture.'],
      ['Изтичането на данни засегна милиони хора.', 'The data leak affected millions of people.', 'The data breach affected millions of people.', 'The leak of data affected millions of people.'],
      ['Криптирането защитава съобщенията ни.', 'Encryption protects our messages.'],
    ]),
    L('Responsibility', [
      ['етика', 'ethics'],
      ['морален', 'moral'],
      ['злоупотреба', 'abuse / misuse', 'abuse', 'misuse'],
      ['контрол', 'control / supervision', 'control', 'supervision', 'oversight'],
      ['прозрачност', 'transparency'],
      ['регулирам', 'to regulate', 'I regulate', 'regulate'],
    ], [
      ['Науката не може без етика.', 'Science cannot do without ethics.', 'Science cannot exist without ethics.', 'Science cannot manage without ethics.'],
      ['Това е морален въпрос, не технически.', 'This is a moral question, not a technical one.', 'It is a moral question, not a technical one.', 'This is a moral issue, not a technical one.', 'It is a moral issue, not a technical one.'],
      ['Рискът от злоупотреба е голям.', 'The risk of abuse is high.', 'The risk of misuse is great.', 'The risk of abuse is great.', 'The risk of misuse is high.'],
      ['Кой упражнява контрол над технологичните гиганти?', 'Who exercises control over the tech giants?', 'Who controls the tech giants?', 'Who has control over the technology giants?'],
      ['Обществото иска повече прозрачност.', 'Society wants more transparency.', 'The public wants more transparency.', 'Society demands more transparency.'],
      ['Трябва ли държавата да регулира интернет?', 'Should the state regulate the internet?', 'Must the state regulate the internet?', 'Should the government regulate the internet?'],
    ]),
  ], { title: 'Камерите', lines: [
    ['Ния', 'Общината ще слага камери с разпознаване на лица на всеки ъгъл.', 'The council is going to put face-recognition cameras on every corner.'],
    ['Пламен', 'И какво лошо има? Ще има по-малко кражби.', 'And what is wrong with that? There will be fewer thefts.'],
    ['Ния', 'Лошото е, че никой не ни пита. Кой ще пази данните?', 'What is wrong is that nobody asks us. Who will keep the data?'],
    ['Пламен', 'Предполагам, полицията.', 'The police, I suppose.'],
    ['Ния', 'А ако данните изтекат? Или ако следващата власт реши да ги използва срещу хората?', 'And if the data leaks? Or if the next government decides to use it against people?'],
    ['Пламен', 'Добре, рискът от злоупотреба съществува. Но аз нямам какво да крия.', 'All right, the risk of abuse exists. But I have nothing to hide.'],
    ['Ния', 'Поверителността не е за хора, които крият нещо. Тя е право.', 'Privacy is not for people who are hiding something. It is a right.'],
    ['Пламен', 'Добре де, ще дойда на протеста. Но само ако няма камери.', 'All right, I will come to the protest. But only if there are no cameras.'],
  ], q: [['What is the council planning?', ['Face-recognition cameras', 'A new police station', 'Free internet']], ['What is Niya worried about?', ['Data leaks and abuse', 'The cost', 'Traffic']], ['What does Plamen agree to at the end?', ['Come to the protest', 'Install a camera', 'Call the police']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>Standard and spoken</h3>
    <p>Speech often differs from the written standard: people say <b>в магазина</b> for both subject and object, <b>кво</b> for <b>какво</b>, and <b>щото</b> for <b>защото</b>. Write the full forms.</p>
    <h3>Literal and figurative</h3>
    <p><b>в буквален смисъл</b> = literally, <b>в преносен смисъл</b> = figuratively. <b>Да ти дойде до гуша</b> (“to have it up to your throat”) = to be fed up.</p>
    <h3>The classics</h3>
    <p><b>Иван Вазов</b> wrote the national novel <b>„Под игото“</b> (Under the Yoke, 1894) about the April Uprising. <b>Христо Ботев</b> was a poet and revolutionary. Bulgarian quotation marks are <b>„…“</b>.</p>`, [
    L('Style', [
      ['изразявам', 'to express', 'I express', 'express'],
      ['изречение', 'sentence (grammar)', 'sentence'],
      ['книжовен', 'literary / standard (language)', 'literary', 'standard', 'written'],
      ['разговорен', 'colloquial / spoken', 'colloquial', 'spoken', 'conversational'],
      ['диалект', 'dialect'],
      ['правопис', 'spelling / orthography', 'spelling', 'orthography'],
    ], [
      ['Трудно ми е да изразя мисълта си.', 'It is hard for me to express my thought.', 'I find it hard to express my thoughts.', 'It is difficult for me to express what I mean.', 'I find it difficult to express my thoughts.', 'I find it hard to put my thoughts into words.'],
      ['Изречението е твърде дълго.', 'The sentence is too long.', 'This sentence is too long.'],
      ['Книжовният език се различава от разговорния.', 'The standard language differs from the colloquial.', 'The literary language differs from the spoken one.', 'Standard language differs from colloquial language.', 'The standard language is different from the spoken language.'],
      ['Баба ми говори на родопски диалект.', 'My grandmother speaks a Rhodope dialect.', 'My grandma speaks the Rhodope dialect.', 'My grandmother speaks in a Rhodope dialect.', 'My grandmother speaks the Rhodope dialect.'],
      ['Българският правопис е сравнително лесен.', 'Bulgarian spelling is relatively easy.', 'Bulgarian spelling is comparatively easy.', 'Bulgarian orthography is relatively easy.'],
      ['В разговорната реч това е напълно нормално.', 'In colloquial speech this is completely normal.', 'In everyday speech this is perfectly normal.', 'In spoken language this is quite normal.', 'In colloquial speech this is perfectly normal.'],
    ]),
    L('Idioms', [
      ['израз', 'expression / phrase', 'expression', 'phrase'],
      ['идиом', 'idiom'],
      ['буквално', 'literally'],
      ['преносен', 'figurative / portable', 'figurative', 'metaphorical', 'portable'],
      ['значение', 'meaning / importance / significance', 'meaning', 'importance', 'significance'],
      ['игра на думи', 'pun / play on words', 'pun', 'play on words', 'wordplay'],
    ], [
      ['Този израз не може да се преведе.', 'This expression cannot be translated.', 'This phrase cannot be translated.', 'That expression cannot be translated.', 'This expression is untranslatable.'],
      ['Идиомите са най-трудната част от езика.', 'Idioms are the hardest part of a language.', 'Idioms are the most difficult part of the language.', 'Idioms are the hardest part of the language.'],
      ['Не го разбирай буквално.', 'Do not take it literally.', 'Do not understand it literally.', '~Не го разбирайте буквално.'],
      ['Думата е употребена в преносен смисъл.', 'The word is used in a figurative sense.', 'The word is used figuratively.', 'The word is used in the figurative sense.'],
      ['Какво е значението на тази дума?', 'What is the meaning of this word?', 'What does this word mean?'],
      ['Заглавието е игра на думи.', 'The title is a play on words.', 'The title is a pun.', 'The title is wordplay.'],
    ]),
    L('The classics', [
      ['класика', 'classic / classics', 'classic', 'classics'],
      ['поет', 'poet'],
      ['творчество', 'body of work / creative work', 'body of work', 'work', 'creative work', 'oeuvre'],
      ['произведение', 'work (of art or literature) / piece', 'work', 'piece', 'piece of work'],
      ['герой', 'hero / character', 'hero', 'character', 'protagonist'],
      ['сюжет', 'plot / storyline', 'plot', 'storyline', 'story'],
    ], [
      ['„Под игото“ е класика на българската литература.', 'Under the Yoke is a classic of Bulgarian literature.', 'The novel Under the Yoke is a classic of Bulgarian literature.'],
      ['Ботев е поет и революционер.', 'Botev is a poet and a revolutionary.', 'Botev was a poet and revolutionary.', 'Botev was a poet and a revolutionary.'],
      ['Творчеството на Вазов е огромно.', "Vazov's body of work is huge.", "Vazov's work is enormous.", 'The work of Vazov is vast.', "Vazov's output is enormous."],
      ['Кое е най-известното му произведение?', 'Which is his most famous work?', 'What is his most famous work?', 'What is his best-known work?'],
      ['Главният герой е учител в малко село.', 'The main character is a teacher in a small village.', 'The hero is a teacher in a small village.', 'The protagonist is a teacher in a small village.'],
      ['Сюжетът е прост, но езикът е великолепен.', 'The plot is simple, but the language is magnificent.', 'The plot is simple but the language is superb.', 'The plot is simple, but the language is wonderful.', 'The plot is simple, but the language is superb.'],
    ]),
  ], { title: 'Преводачката', lines: [
    ['Ема', 'Как се превежда „дойде ми до гуша“? Буквално е „стигна ми до гърлото“.', 'How do you translate “дойде ми до гуша”? Literally it is “it reached my throat”.'],
    ['Виктор', 'Англичаните казват, че са „нахранени догоре“. Смисълът е същият, образът е друг.', 'The English say they are “fed up”. The meaning is the same, the image is different.'],
    ['Ема', 'А в романа героинята го казва на свекърва си. Звучи ли грубо?', 'And in the novel the heroine says it to her mother-in-law. Does it sound rude?'],
    ['Виктор', 'Малко. Разговорно е, но не е грубо. Зависи от тона.', 'A little. It is colloquial, but not rude. It depends on the tone.'],
    ['Ема', 'Най-трудни ми са игрите на думи. Те просто не се превеждат.', 'Puns are the hardest for me. They simply cannot be translated.'],
    ['Виктор', 'Тогава ги измисляте наново. Добрият преводач е и малко писател.', 'Then you invent them again. A good translator is also a bit of a writer.'],
    ['Ема', 'Значи, ако читателят не забележи превода, съм си свършила работата?', 'So if the reader does not notice the translation, I have done my job?'],
    ['Виктор', 'Точно така. Добрият превод е като чист прозорец.', 'Exactly. A good translation is like a clean window.'],
  ], q: [['What is Emma translating?', ['A novel', 'A poem', 'A film']], ['What is hardest for her?', ['Puns', 'Long sentences', 'Names']], ['What is a good translation like, according to Viktor?', ['A clean window', 'A mirror', 'A bridge']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Facing something: изправен пред</h3>
    <p><b>изправен съм пред</b> = I am faced with: <b>Лекарите бяха изправени пред тежка дилема.</b></p>
    <h3>The verbal noun</h3>
    <p>Imperfective verbs make nouns in <b>-не</b>: <b>лекувам → лекуване</b>, <b>чакам → чакане</b>, <b>ходя → ходене</b>. They are neuter: <b>Чакането е най-лошото.</b></p>
    <h3>Priceless</h3>
    <p><b>няма цена</b> = it is priceless; <b>безценен</b> means the same. <b>на всяка цена</b> = at any price.</p>`, [
    L('Treatment', [
      ['лечение', 'treatment / therapy', 'treatment', 'cure'],
      ['диагноза', 'diagnosis'],
      ['операция', 'operation / surgery', 'operation', 'surgery'],
      ['хирург', 'surgeon'],
      ['възстановяване', 'recovery / restoration', 'recovery', 'restoration'],
      ['симптом', 'symptom'],
    ], [
      ['Лечението продължава шест месеца.', 'The treatment lasts six months.', 'The treatment takes six months.', 'The treatment goes on for six months.'],
      ['Диагнозата беше поставена късно.', 'The diagnosis was made late.', 'The diagnosis came late.'],
      ['Операцията мина успешно.', 'The operation went well.', 'The operation was successful.', 'The surgery went well.', 'The surgery was successful.'],
      ['Хирургът има трийсет години опит.', 'The surgeon has thirty years of experience.', "The surgeon has thirty years' experience."],
      ['Възстановяването ще отнеме време.', 'Recovery will take time.', 'The recovery will take time.'],
      ['Какви са симптомите?', 'What are the symptoms?'],
    ]),
    L('The health system', [
      ['здравеопазване', 'health care / healthcare', 'health care', 'healthcare', 'health service'],
      ['пациент', 'patient'],
      ['медицинска сестра', 'nurse'],
      ['реформа', 'reform'],
      ['недостиг', 'shortage / lack', 'shortage', 'lack', 'deficit'],
      ['частен', 'private'],
    ], [
      ['Здравеопазването се нуждае от реформа.', 'Health care needs reform.', 'The health care system needs reform.', 'Healthcare needs reform.', 'The health system needs reform.'],
      ['Пациентите чакат месеци за преглед.', 'Patients wait months for an examination.', 'Patients wait months for a check-up.', 'Patients wait for months for an appointment.', 'Patients wait months for an appointment.'],
      ['Има недостиг на медицински сестри.', 'There is a shortage of nurses.', 'There is a lack of nurses.'],
      ['Реформата не беше подкрепена от лекарите.', 'The reform was not supported by the doctors.', 'The doctors did not support the reform.', 'The reform was not backed by the doctors.'],
      ['Частните болници са скъпи.', 'Private hospitals are expensive.', 'The private hospitals are expensive.'],
      ['Медицинската сестра ми премери кръвното.', 'The nurse took my blood pressure.', 'The nurse measured my blood pressure.'],
    ]),
    L('Hard choices', [
      ['евтаназия', 'euthanasia'],
      ['донор', 'donor'],
      ['орган', 'organ / authority (body)', 'organ', 'authority', 'body'],
      ['достойнство', 'dignity'],
      ['дилема', 'dilemma'],
      ['живот', 'life'],
    ], [
      ['Евтаназията е забранена в България.', 'Euthanasia is banned in Bulgaria.', 'Euthanasia is illegal in Bulgaria.', 'Euthanasia is forbidden in Bulgaria.', 'Euthanasia is prohibited in Bulgaria.'],
      ['Станах донор на органи.', 'I became an organ donor.', 'I have become an organ donor.'],
      ['Всеки има право да умре с достойнство.', 'Everyone has the right to die with dignity.', 'Everyone has a right to die with dignity.', 'Everybody has the right to die with dignity.'],
      ['Лекарите бяха изправени пред тежка дилема.', 'The doctors faced a difficult dilemma.', 'The doctors were faced with a hard dilemma.', 'The doctors faced a tough dilemma.', 'The doctors were faced with a difficult dilemma.'],
      ['Човешкият живот няма цена.', 'Human life is priceless.', 'Human life has no price.', 'You cannot put a price on human life.'],
      ['Кой има право да решава за живота на друг?', 'Who has the right to decide about the life of another?', "Who has the right to decide on someone else's life?", "Who has the right to decide about another person's life?"],
    ]),
  ], { title: 'Списъкът', lines: [
    ['Доктор Колева', 'Имаме един черен дроб и двама пациенти, които чакат.', 'We have one liver and two patients waiting.'],
    ['Доктор Димов', 'Първият е на шейсет и пет, вторият на двайсет и осем.', 'The first is sixty-five, the second twenty-eight.'],
    ['Доктор Колева', 'Но първият чака от две години. Вторият е в списъка от месец.', 'But the first has been waiting for two years. The second has been on the list for a month.'],
    ['Доктор Димов', 'Шансовете на младия за успешна операция са много по-високи.', 'The young man\'s chances of a successful operation are much higher.'],
    ['Доктор Колева', 'И затова ли животът му е по-ценен?', 'And is that why his life is worth more?'],
    ['Доктор Димов', 'Не казвам това. Казвам, че трябва да мислим за резултата.', 'I am not saying that. I am saying we have to think about the outcome.'],
    ['Доктор Колева', 'Правилата са ясни: решава комисията, не ние.', 'The rules are clear: the committee decides, not us.'],
    ['Доктор Димов', 'Знам. Но след това ние ще трябва да живеем с решението.', 'I know. But afterwards we will have to live with the decision.'],
  ], q: [['What do the doctors have to allocate?', ['A liver', 'A heart', 'A bed']], ['How long has the older patient been waiting?', ['Two years', 'One month', 'Five years']], ['Who makes the final decision?', ['The committee', 'Doctor Koleva', 'Doctor Dimov']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>Has become: стана</h3>
    <p><b>ставам</b> also means “to become”: <b>Центърът стана пешеходна зона.</b> = The centre became a pedestrian zone. <b>Какво стана?</b> = What happened?</p>
    <h3>Prices per square metre</h3>
    <p>Flats are priced <b>на квадратен метър</b> (per square metre); people say <b>квадрат</b> for short: <b>хиляда и петстотин евро на квадрат</b>.</p>
    <h3>City words</h3>
    <p><b>панелка</b> = a block of prefab concrete flats from the socialist era, <b>кооперация</b> = an older or private apartment building, <b>блок</b> = any big block of flats. Sofia districts like <b>Люлин</b> or <b>Младост</b> are full of them.</p>`, [
    L('Urban planning', [
      ['градоустройство', 'urban planning / town planning', 'urban planning', 'town planning', 'city planning'],
      ['инфраструктура', 'infrastructure'],
      ['задръстване', 'traffic jam / congestion', 'traffic jam', 'congestion', 'jam'],
      ['велоалея', 'cycle lane / bike path', 'cycle lane', 'bike lane', 'cycle path', 'bike path'],
      ['пешеходен', 'pedestrian (adj.)', 'pedestrian', 'pedestrianised'],
      ['транспорт', 'transport / transportation', 'transport', 'transportation'],
    ], [
      ['Градоустройството в София е хаотично.', 'Urban planning in Sofia is chaotic.', 'Town planning in Sofia is chaotic.', 'City planning in Sofia is chaotic.'],
      ['Инфраструктурата е остаряла.', 'The infrastructure is outdated.', 'The infrastructure is out of date.', 'The infrastructure is old.'],
      ['Сутрин има ужасни задръствания.', 'In the morning there are terrible traffic jams.', 'There are terrible traffic jams in the mornings.', 'There are awful traffic jams in the morning.', 'There are terrible traffic jams in the morning.'],
      ['Построиха нова велоалея по брега.', 'They built a new cycle lane along the shore.', 'A new cycle path was built along the coast.', 'They have built a new bike lane along the shore.', 'They built a new cycle path along the shore.'],
      ['Центърът стана пешеходна зона.', 'The centre became a pedestrian zone.', 'The centre has become a pedestrian zone.', 'The center became a pedestrian zone.', 'The city centre has become a pedestrian zone.'],
      ['Градският транспорт трябва да е по-евтин.', 'Public transport should be cheaper.', 'City transport should be cheaper.', 'Urban transport has to be cheaper.', 'Public transport must be cheaper.'],
    ]),
    L('Housing', [
      ['жилище', 'home / dwelling / housing', 'home', 'dwelling', 'housing', 'residence'],
      ['панелка', 'prefab block of flats (informal)', 'prefab block', 'panel block', 'concrete block of flats'],
      ['кооперация', 'apartment building / co-operative', 'apartment building', 'block of flats', 'co-operative'],
      ['ипотека', 'mortgage'],
      ['строител', 'builder / construction worker', 'builder', 'construction worker'],
      ['квадратен метър', 'square metre / square meter', 'square metre', 'square meter'],
    ], [
      ['Жилищата в столицата поскъпнаха.', 'Homes in the capital have become more expensive.', 'Housing in the capital has become more expensive.', 'Flats in the capital have gone up in price.', 'Housing in the capital got more expensive.'],
      ['Израснах в панелка в Люлин.', 'I grew up in a prefab block in Lyulin.', 'I grew up in a concrete block of flats in Lyulin.', 'I grew up in a panel block in Lyulin.'],
      ['Живеем в стара кооперация в центъра.', 'We live in an old apartment building in the centre.', 'We live in an old block of flats in the center.', 'We live in an old block of flats in the centre.', 'We live in an old apartment building in the center.'],
      ['Ще изплащаме ипотеката двайсет години.', 'We will be paying off the mortgage for twenty years.', 'We will pay off the mortgage over twenty years.', 'We will be paying the mortgage for twenty years.'],
      ['Строителите закъсняват с година.', 'The builders are a year behind.', 'The builders are running a year late.', 'The builders are one year late.'],
      ['Колко струва квадратният метър?', 'How much is a square metre?', 'How much does a square metre cost?', 'How much is the price per square metre?', 'How much is a square meter?'],
    ]),
    L('Public space', [
      ['обществен', 'public / social', 'public', 'social', 'communal'],
      ['пространство', 'space'],
      ['пейка', 'bench'],
      ['градинка', 'small park / public garden', 'small park', 'public garden', 'little garden'],
      ['тротоар', 'pavement / sidewalk', 'pavement', 'sidewalk'],
      ['графит', 'graffiti / graphite', 'graffiti', 'graphite'],
    ], [
      ['Обществените пространства трябва да са за всички.', 'Public spaces should be for everyone.', 'Public spaces must be for everyone.', 'Public spaces should be for everybody.'],
      ['Сложиха нови пейки в градинката.', 'They put new benches in the little park.', 'New benches were put in the park.', 'They put new benches in the small park.', 'They put new benches in the public garden.'],
      ['Колите паркират по тротоарите.', 'Cars park on the pavements.', 'Cars park on the sidewalks.', 'The cars park on the pavements.', 'Cars park on the pavement.'],
      ['Някои графити са истинско изкуство.', 'Some graffiti is real art.', 'Some graffiti are real art.', 'Some graffiti is true art.'],
      ['Пространството между блоковете е празно.', 'The space between the blocks is empty.', 'The space between the blocks of flats is empty.'],
      ['Градът има нужда от повече зелени площи.', 'The city needs more green spaces.', 'The town needs more green areas.', 'The city needs more green areas.', 'The town needs more green spaces.'],
    ]),
  ], { title: 'Дворът между блоковете', lines: [
    ['Ния', 'Знаеш ли, че искат да строят нов блок на мястото на градинката?', 'Do you know that they want to build a new block where the little park is?'],
    ['Борис', 'Пак ли? Това е последното зелено място в квартала.', 'Again? It is the last green space in the neighbourhood.'],
    ['Ния', 'Строителят казва, че има всички разрешителни.', 'The builder says he has all the permits.'],
    ['Борис', 'Разрешителни от кого? Ние, жителите, не сме питани.', 'Permits from whom? We residents have not been asked.'],
    ['Ния', 'По закон трябва да има обществено обсъждане. Имало е — в осем сутринта, в сряда.', 'By law there has to be a public consultation. Apparently there was one — at eight in the morning, on a Wednesday.'],
    ['Борис', 'Значи никой не е дошъл. Много удобно.', 'So nobody came. Very convenient.'],
    ['Ния', 'Събираме подписи. Децата нарисуваха плакати.', 'We are collecting signatures. The children painted posters.'],
    ['Борис', 'Дай ми листа. И ще говоря със съседите от всички входове.', 'Give me the sheet. And I will talk to the neighbours from all the entrances.'],
  ], q: [['What is planned for the little park?', ['A new block of flats', 'A car park', 'A playground']], ['When was the public consultation?', ['At eight in the morning on a Wednesday', 'On Saturday evening', 'It never happened at all']], ['What will Boris do?', ['Collect signatures from the neighbours', 'Call the builder', 'Move to another district']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>Abstract nouns: -ост, -ство, -ние</h3>
    <p>Bulgarian makes abstract nouns with <b>-ост</b> (feminine: <b>смел → смелост</b>, <b>мъдър → мъдрост</b>), <b>-ство</b> (neuter: <b>човечество, приятелство</b>) and <b>-ние</b> (neuter: <b>съществуване, познание</b>).</p>
    <h3>Therefore: следователно</h3>
    <p>Reasoning words: <b>следователно</b> (therefore), <b>тоест</b> (that is), <b>с други думи</b> (in other words), <b>в крайна сметка</b> (in the end, after all).</p>
    <h3>The important thing</h3>
    <p>A neuter adjective with “the” is a noun: <b>важното</b> = the important thing, <b>най-хубавото</b> = the best part, <b>странното</b> = the strange thing.</p>`, [
    L('Philosophy', [
      ['философия', 'philosophy'],
      ['истина', 'truth'],
      ['съществуване', 'existence'],
      ['разум', 'reason / mind / intellect', 'reason', 'mind', 'intellect'],
      ['съзнание', 'consciousness / awareness', 'consciousness', 'awareness', 'mind'],
      ['познание', 'knowledge / cognition', 'knowledge', 'cognition', 'learning'],
    ], [
      ['Философията започва с учудване.', 'Philosophy begins with wonder.', 'Philosophy starts with wonder.'],
      ['Истината е някъде по средата.', 'The truth is somewhere in the middle.', 'The truth lies somewhere in between.', 'The truth is somewhere in between.'],
      ['Смисълът на съществуването е въпрос без отговор.', 'The meaning of existence is a question with no answer.', 'The meaning of existence is a question without an answer.', 'The meaning of existence is an unanswerable question.'],
      ['Мисля, следователно съществувам.', 'I think, therefore I am.', 'I think, therefore I exist.'],
      ['Разумът трябва да контролира чувствата.', 'Reason must control the emotions.', 'Reason should control feelings.', 'Reason must control the feelings.', 'Reason should control the emotions.'],
      ['Какво е съзнанието?', 'What is consciousness?'],
      ['Познанието е сила.', 'Knowledge is power.'],
    ]),
    L('Meaning', [
      ['ценност', 'value (moral) / something precious', 'value', 'values', 'treasure'],
      ['принцип', 'principle'],
      ['вяра', 'faith / belief', 'faith', 'belief'],
      ['надежда', 'hope'],
      ['любов', 'love'],
      ['смърт', 'death'],
    ], [
      ['Семейството е най-голямата ценност за мен.', 'Family is the greatest value for me.', 'For me, family is what matters most.', 'Family is my most important value.', 'For me family is the most precious thing.'],
      ['Той е човек с принципи.', 'He is a man of principle.', 'He is a man of principles.', 'He is a principled man.', 'He is a person of principle.'],
      ['Вярата му помогна да преживее загубата.', 'His faith helped him get through the loss.', 'Faith helped him survive the loss.', 'His faith helped him to cope with the loss.', 'His faith helped him get over the loss.'],
      ['Надеждата умира последна.', 'Hope dies last.', 'Hope is the last thing to die.'],
      ['Любовта не се купува.', 'Love cannot be bought.', 'You cannot buy love.', 'Love is not for sale.'],
      ['Страхът от смъртта е човешки.', 'The fear of death is human.', 'Fear of death is human.'],
    ]),
    L('What matters', [
      ['важен', 'important'],
      ['същност', 'essence / nature', 'essence', 'nature', 'substance'],
      ['материален', 'material'],
      ['духовен', 'spiritual'],
      ['стойност', 'worth / value (price)', 'worth', 'value', 'cost'],
      ['смирение', 'humility'],
    ], [
      ['Най-важното в живота не са парите.', 'The most important thing in life is not money.', 'Money is not the most important thing in life.'],
      ['Кое е наистина важно за теб?', 'What is really important to you?', 'What really matters to you?', 'What is truly important to you?', '~Кое е наистина важно за вас?'],
      ['В същността си човекът е добър.', 'At heart, people are good.', 'In essence, man is good.', 'Essentially, people are good.', 'At heart, man is good.', 'By nature, people are good.'],
      ['Материалните неща не носят щастие.', 'Material things do not bring happiness.'],
      ['Духовният живот е важен за много хора.', 'Spiritual life is important to many people.', 'Spiritual life matters to many people.', 'The spiritual life is important to many people.'],
      ['Стойността на една вещ не е в цената ѝ.', 'The value of a thing is not in its price.', 'The worth of an object is not its price.', 'The value of a thing does not lie in its price.'],
      ['Смирението е рядка добродетел.', 'Humility is a rare virtue.'],
    ]),
  ], { title: 'Последната лекция', lines: [
    ['Професорът', 'Това е последната ни лекция. Искам да ви попитам нещо просто: какво е важно?', 'This is our last lecture. I want to ask you something simple: what matters?'],
    ['Ния', 'Истината. Без нея всичко останало е лъжа.', 'The truth. Without it, everything else is a lie.'],
    ['Пламен', 'Свободата. Истината не стига, ако не можеш да я кажеш.', 'Freedom. The truth is not enough if you cannot say it.'],
    ['Професорът', 'А вие, Викторе? Мълчите от началото на семестъра.', 'And you, Viktor? You have been silent since the start of the semester.'],
    ['Виктор', 'Мисля, че важното са хората до теб. Философията не те държи за ръка в болницата.', 'I think what matters is the people next to you. Philosophy does not hold your hand in hospital.'],
    ['Професорът', 'Хм. Значи любовта е над истината и свободата?', 'Hm. So love is above truth and freedom?'],
    ['Виктор', 'Не над тях. Без нея те са просто думи.', 'Not above them. Without it they are just words.'],
    ['Професорът', 'Чакал съм цял семестър за този отговор. Благодаря ви. Свободни сте.', 'I have waited a whole semester for that answer. Thank you. You may go.'],
  ], q: [['What does Niya say matters most?', ['The truth', 'Freedom', 'Love']], ['Why has Viktor been noticed?', ['He has been silent all semester', 'He is always late', 'He is the best student']], ['What does Viktor say matters?', ['The people close to you', 'Money', 'Knowledge']]] }),
);
Object.assign(C.gloss, {
  'добрият': 'the good', 'умее': '(he, she) knows how to', 'делегира': 'to delegate (да делегира)', 'подчинените': 'the subordinates',
  'уважават': '(they) respect', 'мотивирате': '(you) motivate', 'екипа': 'the team', 'негово': 'his', 'удвои': '(it) doubled',
  'печалбата': 'the profit', 'редовната': 'the regular', 'обратна': 'reverse / return (обратна връзка = feedback)', 'ключова': 'key / crucial',
  'свърша': '(I) finish / get done', 'първата': 'the first', 'дневния': 'the daily (дневния ред = the agenda)', 'ред': 'order / row / line',
  'води': '(he, she) leads / keeps (води протокола = takes the minutes)', 'протокола': 'the minutes', 'заседанието': 'the meeting',
  'отложено': 'postponed', 'обсъдим': '(we) discuss', 'бюджета': 'the budget', 'отложим': '(we) postpone', 'минем': '(we) move on / go over',
  'към': 'to / towards', 'окончателното': 'the final', 'директора': 'the director', 'стратегията': 'the strategy', 'следващите': 'the next',
  'сигурността': 'the safety / the security', 'нашият': 'our', 'най-голям': 'biggest / greatest',
  'колебайте': 'hesitate (не се колебайте = do not hesitate)', 'попитате': '(you) ask', 'последствия': 'consequences', 'грешката': 'the mistake',
  'опитах': '(I) tried (опитах се)', 'убедя': '(I) convince (да го убедя)', 'успях': '(I) succeeded / managed', 'доводите': 'the arguments',
  'основателни': 'justified / well-founded', 'позовавам': '(I) refer (позовавам се на)', 'член': 'article / member', 'пети': 'fifth',
  'предложението': 'the proposal', 'изцяло': 'entirely / fully', 'данните': 'the data', 'опровергават': '(they) refute',
  'тезата': 'the thesis / the claim', 'тревогите': 'the worries / the concerns', 'жителите': 'the residents', 'речта': 'the speech',
  'трогна': '(it) moved / touched', 'публиката': 'the audience', 'стана': '(he, she) stood up / became / happened', 'аргументите': 'the arguments',
  'убедителни': 'convincing', 'въпрос': 'question / issue', 'рекламата': 'advertising / the advert', 'внушава': '(it) suggests / makes believe',
  'сгреших': '(I) was wrong / made a mistake', 'най-добрият': 'the best', 'вариант': 'option / version', 'качеството': 'the quality',
  'такова': 'such / like that (n.)', 'макар': 'although (макар че)', 'приема': '(I) accept (ще го приема)', 'приемам': '(I) accept',
  'документа': 'documents (after a number)', 'подайте': 'submit! / hand in!', 'заявлението': 'the application', 'удостоверението': 'the certificate',
  'издава': '(it) is issued (се издава)', 'срок': 'period / deadline (в срок от = within)', 'служителката': 'the clerk (woman)',
  'прати': '(he, she) sent', 'друго': 'another / other (n.)', 'бюрокрацията': 'the bureaucracy', 'безкрайна': 'endless',
  'попълнихте': '(you) filled in', 'документи': 'documents', 'влиза': '(it) enters / comes (влиза в сила = comes into force)', 'януари': 'January',
  'разпоредбите': 'the provisions', 'закона': 'the law', 'ясни': 'clear', 'парламентът': 'the parliament', 'прие': '(it) adopted / accepted',
  'изменения': 'amendments', 'носенето': 'wearing / the wearing', 'маска': 'mask', 'задължително': 'compulsory',
  'спазват': '(they) observe / comply with', 'присъствам': '(I) attend / am present', 'иванов': 'Ivanov (surname)', 'вашето': 'your (formal)',
  'десети': 'tenth', 'май': 'May', 'служителят': 'the employee', 'отпуск': 'leave / time off', 'копие': 'copy',
  'оглед': 'view (с оглед на = in view of)', 'горепосоченото': 'the above', 'молбата': 'the request / the application',
  'отхвърля': '(it) is rejected (се отхвърля)', 'учи': '(he, she) studies / learns', 'софийския': 'the Sofia (adj.)',
  'ходенето': 'going / the going', 'срамно': 'shameful', 'страховете': 'the fears', 'подсъзнанието': 'the subconscious',
  'тревожността': 'the anxiety', 'най-честото': 'the most common', 'психично': 'mental', 'разстройство': 'disorder', 'депресията': 'depression',
  'слабост': 'weakness', 'болест': 'illness / disease', 'терапията': 'the therapy', 'контролира': '(he, she) controls / to control',
  'емоциите': 'the emotions', 'гневът': 'the anger', 'съветник': 'adviser', 'завистта': 'the envy', 'разяжда': '(it) eats away / corrodes',
  'човека': 'the person', 'отвътре': 'from inside / from within', 'изчерви': 'blushed (се изчерви)', 'почувствах': '(I) felt',
  'огромно': 'enormous / huge', 'самотата': 'the loneliness', 'модерния': 'the modern', 'свят': 'world', 'поведението': 'the behaviour',
  'неприемливо': 'unacceptable', 'реагира': '(he, she) reacted / reacts', 'благородна': 'noble', 'импулсивна': 'impulsive', 'избрах': '(I) chose',
  'отговоря': '(I) answer (да не отговоря)', 'глобализацията': 'the globalisation', 'предимства': 'advantages', 'недостатъци': 'disadvantages',
  'международната': 'the international', 'забави': 'slowed down (се забави)', 'вносът': 'the imports', 'китай': 'China', 'веригите': 'the chains',
  'доставки': 'supplies / deliveries', 'прекъснати': 'interrupted / disrupted', 'зависимостта': 'the dependence', 'руския': 'the Russian',
  'газ': 'gas', 'европейския': 'the European', 'седма': 'seventh', 'страни': 'countries / sides', 'стари': 'old', 'съюзници': 'allies',
  'съюзът': 'the union', 'наложи': '(it) imposed', 'влиянието': 'the influence', 'региона': 'the region', 'конфликтите': 'the conflicts',
  'решават': '(they) are solved (се решават)', 'енергийната': 'the energy (adj.)', 'посолството': 'the embassy', 'затворено': 'closed',
  'опитен': 'experienced', 'преговорите': 'the negotiations', 'продължиха': '(they) continued', 'подписаха': '(they) signed',
  'суверенитета': 'the sovereignty', 'мирът': 'the peace', 'по-ценен': 'more valuable / more precious', 'изкуственият': 'the artificial',
  'интелект': 'intelligence / intellect', 'алгоритъмът': 'the algorithm', 'решава': '(he, she, it) decides', 'виждаме': '(we) see',
  'новото': 'the new', 'злато': 'gold', 'автоматизацията': 'the automation', 'работни': 'working (работни места = jobs)',
  'места': 'places (работни места = jobs)', 'роботите': 'the robots', 'склада': 'the warehouse', 'моделът': 'the model', 'обучен': 'trained',
  'текстове': 'texts', 'поверителността': 'the privacy', 'лични': 'personal', 'камерите': 'the cameras', 'позволяват': '(they) allow',
  'масово': 'mass', 'ваше': 'your (formal)', 'можем': '(we) can', 'използваме': '(we) use', 'изтичането': 'the leak', 'засегна': '(it) affected',
  'криптирането': 'the encryption', 'съобщенията': 'the messages', 'науката': 'science', 'технически': 'technical', 'рискът': 'the risk',
  'упражнява': '(he, she) exercises', 'технологичните': 'the technology (adj.)', 'гиганти': 'giants', 'обществото': 'society / the public',
  'държавата': 'the state', 'регулира': '(it) regulate (да регулира)', 'трудно': 'hard / difficult', 'изразя': '(I) express (да изразя)',
  'мисълта': 'the thought', 'изречението': 'the sentence', 'книжовният': 'the literary / the standard', 'различава': '(it) differs (се различава)',
  'разговорния': 'the colloquial', 'говори': '(he, she) speaks', 'родопски': 'Rhodope (adj.)', 'сравнително': 'relatively', 'лесен': 'easy',
  'разговорната': 'the colloquial / the spoken', 'преведе': 'be translated (да се преведе)', 'идиомите': 'the idioms', 'най-трудната': 'the hardest',
  'разбирай': 'understand! / take!', 'употребена': 'used', 'значението': 'the meaning', 'игра': 'game / play', 'игото': 'the yoke',
  'литература': 'literature', 'революционер': 'revolutionary', 'творчеството': 'the body of work', 'вазов': 'Vazov (writer)',
  'най-известното': 'the most famous', 'главният': 'the main', 'сюжетът': 'the plot', 'прост': 'simple', 'великолепен': 'magnificent / superb',
  'лечението': 'the treatment', 'продължава': '(it) lasts / continues', 'диагнозата': 'the diagnosis', 'поставена': 'made / placed',
  'операцията': 'the operation', 'успешно': 'successfully / successful', 'хирургът': 'the surgeon', 'трийсет': 'thirty',
  'възстановяването': 'the recovery', 'симптомите': 'the symptoms', 'здравеопазването': 'health care', 'нуждае': '(it) needs (се нуждае от)',
  'пациентите': 'the patients', 'месеци': 'months', 'преглед': 'examination / check-up', 'медицински': 'medical (медицински сестри = nurses)',
  'сестри': 'sisters / nurses', 'реформата': 'the reform', 'подкрепена': 'supported', 'лекарите': 'the doctors', 'частните': 'the private',
  'болници': 'hospitals', 'скъпи': 'expensive', 'медицинската': 'the medical (медицинската сестра = the nurse)', 'премери': '(he, she) measured',
  'кръвното': 'blood pressure (informal)', 'евтаназията': 'euthanasia', 'станах': '(I) became', 'органи': 'organs',
  'умре': '(he, she) die (да умре)', 'изправени': 'faced / standing up', 'човешкият': 'the human', 'живота': 'the life',
  'градоустройството': 'urban planning', 'хаотично': 'chaotic', 'инфраструктурата': 'the infrastructure', 'остаряла': 'outdated',
  'ужасни': 'terrible', 'задръствания': 'traffic jams', 'брега': 'the shore / the coast', 'пешеходна': 'pedestrian', 'зона': 'zone',
  'градският': 'the city (adj.)', 'по-евтин': 'cheaper', 'жилищата': 'homes / housing', 'столицата': 'the capital',
  'поскъпнаха': '(they) became more expensive', 'люлин': 'Lyulin (Sofia district)', 'изплащаме': '(we) pay off', 'ипотеката': 'the mortgage',
  'строителите': 'the builders', 'закъсняват': '(they) are late', 'квадратният': 'the square', 'метър': 'metre', 'обществените': 'the public',
  'пространства': 'spaces', 'сложиха': '(they) put', 'пейки': 'benches', 'градинката': 'the little park', 'колите': 'the cars',
  'паркират': '(they) park', 'тротоарите': 'the pavements', 'някои': 'some', 'графити': 'graffiti', 'пространството': 'the space',
  'блоковете': 'the blocks (of flats)', 'празно': 'empty', 'площи': 'areas', 'философията': 'philosophy', 'учудване': 'wonder / amazement',
  'някъде': 'somewhere', 'съществуването': 'existence', 'отговор': 'answer', 'следователно': 'therefore', 'съществувам': '(I) exist',
  'разумът': 'reason', 'чувствата': 'the feelings', 'съзнанието': 'consciousness', 'познанието': 'knowledge',
  'най-голямата': 'the greatest / the biggest', 'принципи': 'principles', 'вярата': 'the faith', 'преживее': '(he, she) get through (да преживее)',
  'загубата': 'the loss', 'надеждата': 'hope', 'умира': '(it) dies', 'последна': 'last', 'любовта': 'love',
  'купува': '(it) buys (не се купува = cannot be bought)', 'страхът': 'the fear', 'смъртта': 'death', 'човешки': 'human',
  'наистина': 'really / truly', 'същността': 'the essence (в същността си = at heart)', 'човекът': 'man / the person',
  'материалните': 'the material', 'духовният': 'the spiritual', 'стойността': 'the value', 'вещ': 'thing / object', 'смирението': 'humility',
  'рядка': 'rare', 'добродетел': 'virtue',
});
})();
