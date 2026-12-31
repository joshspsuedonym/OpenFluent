// OpenFluent: Bulgarian course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as bg.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bg;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>A false friend: евентуално</h3>
    <p><b>евентуално</b> means “possibly, if need be”, never “eventually”. “Eventually” is <b>в крайна сметка</b> or <b>накрая</b>.</p>
    <h3>Supposedly: уж</h3>
    <p><b>уж</b> marks something you do not quite believe: <b>Уж беше болен.</b> = He was supposedly ill. It can also mean “pretending”: <b>Уж спеше.</b> = He was pretending to sleep.</p>
    <h3>Saying less</h3>
    <p>Bulgarian irony often works by understatement: <b>Леко закъсняхме — с два часа.</b> <b>Не е лошо</b> can mean “excellent”. <b>Горе-долу</b> (so-so) is the safest answer to <b>Как си?</b></p>`, [
    L('Hedging', [
      ['може би', 'maybe / perhaps', 'maybe', 'perhaps'],
      ['сякаш', 'as if / as though / seemingly', 'as if', 'as though', 'seemingly'],
      ['вероятно', 'probably / likely', 'probably', 'likely'],
      ['евентуално', 'possibly / if need be', 'possibly', 'potentially', 'if need be'],
      ['като че ли', 'it seems / as though', 'it seems', 'as though', 'apparently'],
      ['до известна степен', 'to a certain extent', 'to some extent', 'up to a point'],
    ], [
      ['Може би сте прав, но ще проверя.', 'Maybe you are right, but I will check.', 'Perhaps you are right, but I will check.', '~Може би си прав, но ще проверя.', '~Може би сте права, но ще проверя.'],
      ['Сякаш нищо не се е случило.', 'As if nothing had happened.', 'It is as if nothing has happened.', 'As if nothing happened.', 'It is as though nothing has happened.'],
      ['Вероятно ще закъснея малко.', 'I will probably be a bit late.', 'I will probably be a little late.', 'I am probably going to be a little late.'],
      ['Евентуално бихме могли да се срещнем в четвъртък.', 'We could possibly meet on Thursday.', 'Possibly we could meet on Thursday.', 'We might possibly meet on Thursday.'],
      ['Като че ли започва да вали.', 'It looks as though it is starting to rain.', 'It seems to be starting to rain.', 'It looks like it is starting to rain.'],
      ['До известна степен това е вярно.', 'To a certain extent this is true.', 'To some extent that is true.', 'This is true to a certain extent.', 'Up to a point, this is true.'],
    ]),
    L('Understatement', [
      ['особено', 'especially / particularly', 'especially', 'particularly'],
      ['леко', 'slightly / lightly / gently', 'slightly', 'lightly', 'gently'],
      ['горе-долу', 'so-so / more or less', 'so-so', 'more or less', 'roughly'],
      ['не съвсем', 'not quite / not exactly', 'not quite', 'not exactly', 'not entirely'],
      ['хич', 'not at all (colloquial)', 'not at all', 'at all'],
      ['нещо като', 'something like / a sort of', 'something like', 'a sort of', 'kind of'],
    ], [
      ['Не съм особено впечатлен.', 'I am not particularly impressed.', 'I am not especially impressed.', '~Не съм особено впечатлена.'],
      ['Леко закъсняхме — с два часа.', 'We were slightly late — by two hours.', 'We were a little late — two hours.', 'We were a bit late, by two hours.', 'We were slightly late, by two hours.'],
      ['Как си? — Горе-долу.', 'How are you? So-so.', 'How are you? — So-so.', 'How are you? Not bad.'],
      ['Не е съвсем така.', 'That is not quite so.', 'It is not quite like that.', 'That is not quite right.', 'Not exactly.', 'That is not exactly so.'],
      ['Хич не ми пука.', 'I could not care less.', 'I do not care at all.', 'I do not give a damn.'],
      ['Това беше нещо като купон.', 'It was a sort of party.', 'It was something like a party.', 'It was a party of sorts.', 'It was kind of a party.'],
    ]),
    L('Irony', [
      ['ирония', 'irony'],
      ['шегувам се', 'to joke / to be kidding', 'to joke', 'to be kidding', 'to kid'],
      ['сериозно', 'seriously / really?', 'seriously', 'really'],
      ['подигравка', 'mockery / ridicule / jibe', 'mockery', 'ridicule', 'jibe', 'taunt'],
      ['сарказъм', 'sarcasm'],
      ['уж', 'supposedly / allegedly / pretending', 'supposedly', 'allegedly', 'pretending'],
    ], [
      ['Казах го с ирония.', 'I said it ironically.', 'I said it with irony.'],
      ['Шегуваш ли се?', 'Are you joking?', 'Are you kidding?', 'Are you kidding me?', '~Шегувате ли се?'],
      ['Сериозно ли говориш?', 'Are you serious?', 'Are you speaking seriously?', 'Do you mean it?', '~Сериозно ли говорите?'],
      ['Това беше подигравка, не комплимент.', 'That was mockery, not a compliment.', 'That was a jibe, not a compliment.', 'It was mockery, not a compliment.'],
      ['Сарказмът не винаги се превежда.', 'Sarcasm does not always translate.', 'Sarcasm cannot always be translated.'],
      ['Уж беше болен, а го видях на мача.', 'He was supposedly ill, but I saw him at the match.', 'He was supposed to be sick, but I saw him at the game.', 'He was allegedly ill, but I saw him at the match.', 'He was supposedly sick, but I saw him at the match.'],
    ]),
  ], { title: 'Много благодаря', lines: [
    ['Ния', 'Как мина вечерята с родителите на Калин?', 'How did dinner with Kalin\'s parents go?'],
    ['Десислава', 'Горе-долу. Майка му каза, че съм „много интересно облечена“.', 'So-so. His mother said I was “very interestingly dressed”.'],
    ['Ния', 'Ох. Това комплимент ли е?', 'Oh. Is that a compliment?'],
    ['Десислава', 'Уж комплимент. После попита дали винаги готвя толкова… смело.', 'Supposedly a compliment. Then she asked whether I always cook so… boldly.'],
    ['Ния', 'Ти си носила храна?', 'You brought food?'],
    ['Десислава', 'Баница. Леко изгоряла. Съвсем леко — отдолу и отгоре.', 'Banitsa. Slightly burnt. Only very slightly — on the bottom and the top.'],
    ['Ния', 'А баща му?', 'And his father?'],
    ['Десислава', 'Изяде три парчета и каза: „Не е лошо.“ Калин казва, че това е най-голямата похвала в семейството им.', 'He ate three pieces and said: “Not bad.” Kalin says that is the highest praise in their family.'],
  ], q: [['What did Kalin\'s mother say about Desislava?', ['That she was very interestingly dressed', 'That she was beautiful', 'That she was late']], ['What did Desislava bring?', ['A slightly burnt banitsa', 'A cake', 'Wine']], ['What does "Не е лошо" mean in Kalin\'s family?', ['The highest praise', 'A polite insult', 'Nothing special']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>The impersonal “we”</h3>
    <p>Academic Bulgarian prefers <b>ние</b> forms or the passive with <b>се</b>: <b>Предлагаме нов подход.</b> <b>Разглеждат се три случая.</b> = Three cases are examined.</p>
    <h3>It follows that</h3>
    <p><b>От това следва, че…</b> = It follows that… <b>Следователно</b> = therefore, <b>обаче</b> = however, <b>по-нататък</b> = further on, <b>както беше споменато</b> = as was mentioned.</p>
    <h3>Footnotes and quotes</h3>
    <p><b>бележка под линия</b> = footnote. Quotations use <b>„…“</b>; <b>дословно</b> = word for word, <b>цит. съч.</b> = op. cit.</p>`, [
    L('Arguing in writing', [
      ['теза', 'thesis / claim', 'thesis', 'claim', 'argument'],
      ['хипотеза', 'hypothesis'],
      ['извод', 'conclusion / inference / finding', 'conclusion', 'inference', 'finding'],
      ['анализ', 'analysis'],
      ['следва', 'it follows / (he, she) follows', 'it follows', 'follows'],
      ['подход', 'approach'],
    ], [
      ['Тезата на статията е спорна.', 'The thesis of the article is debatable.', "The article's thesis is debatable.", 'The thesis of the article is controversial.', 'The claim of the article is debatable.'],
      ['Хипотезата трябва да бъде проверена.', 'The hypothesis must be tested.', 'The hypothesis has to be verified.', 'The hypothesis needs to be tested.', 'The hypothesis must be checked.'],
      ['От данните следва ясен извод.', 'A clear conclusion follows from the data.', 'The data lead to a clear conclusion.', 'A clear conclusion can be drawn from the data.'],
      ['Анализът обхваща последните двайсет години.', 'The analysis covers the last twenty years.', 'The analysis covers the past twenty years.'],
      ['Предлагаме нов подход към проблема.', 'We propose a new approach to the problem.', 'We suggest a new approach to the problem.'],
      ['Изводите са предварителни.', 'The conclusions are preliminary.', 'The findings are preliminary.'],
    ]),
    L('Citing', [
      ['цитат', 'quotation / quote', 'quotation', 'quote', 'citation'],
      ['цитирам', 'to quote / to cite', 'to quote', 'to cite'],
      ['позоваване', 'reference / citation', 'reference', 'citation'],
      ['библиография', 'bibliography'],
      ['плагиатство', 'plagiarism'],
      ['бележка под линия', 'footnote'],
    ], [
      ['Цитатът е от предговора на книгата.', 'The quotation is from the preface of the book.', 'The quote is from the foreword to the book.', "The quotation is from the book's preface.", 'The quote is from the preface of the book.'],
      ['Цитирам дословно: „Езикът е душата на народа“.', 'I quote word for word: "Language is the soul of a people".', 'I am quoting verbatim: "Language is the soul of the nation".', 'I quote verbatim: "Language is the soul of the people".'],
      ['Липсва позоваване на източника.', 'A reference to the source is missing.', 'There is no reference to the source.', 'The source is not cited.'],
      ['Библиографията е в края на книгата.', 'The bibliography is at the end of the book.'],
      ['Плагиатството е сериозно нарушение.', 'Plagiarism is a serious offence.', 'Plagiarism is a serious violation.', 'Plagiarism is a serious breach.', 'Plagiarism is a serious offense.'],
      ['Вижте бележката под линия.', 'See the footnote.', 'Look at the footnote.', '~Виж бележката под линия.'],
    ]),
    L('Structuring a paper', [
      ['увод', 'introduction'],
      ['заключение', 'conclusion (of a text) / imprisonment', 'conclusion', 'concluding section'],
      ['раздел', 'section / part', 'section', 'part', 'division'],
      ['резюме', 'abstract / summary', 'abstract', 'summary'],
      ['структура', 'structure'],
      ['аргументирам', 'to substantiate / to argue (a point)', 'to substantiate', 'to argue', 'to justify', 'to back up'],
    ], [
      ['В увода представям целта на изследването.', 'In the introduction I present the aim of the research.', 'In the introduction I set out the aim of the study.', 'In the introduction I present the purpose of the study.', 'In the introduction I present the aim of the study.'],
      ['Заключението е твърде кратко.', 'The conclusion is too short.'],
      ['Във втория раздел разглеждам методите.', 'In the second section I examine the methods.', 'In the second section I look at the methods.', 'In the second section I discuss the methods.'],
      ['Резюмето не трябва да надвишава двеста думи.', 'The abstract must not exceed two hundred words.', 'The abstract should not exceed two hundred words.', 'The summary must not be longer than two hundred words.'],
      ['Структурата на текста е ясна.', 'The structure of the text is clear.', 'The text has a clear structure.'],
      ['Трябва да аргументирате всяко твърдение.', 'You must substantiate every claim.', 'You have to back up every claim.', 'You need to justify every statement.', 'You must support every claim with arguments.'],
    ]),
  ], { title: 'Рецензентът', lines: [
    ['Доцентът', 'Прочетох статията ви. Тезата е интересна, но не е аргументирана.', 'I have read your article. The thesis is interesting, but it is not substantiated.'],
    ['Докторантката', 'В третия раздел има данни от двеста анкети.', 'In the third section there is data from two hundred questionnaires.'],
    ['Доцентът', 'Данни има. Анализ няма. От таблиците не следва нищо.', 'There is data. There is no analysis. Nothing follows from the tables.'],
    ['Докторантката', 'Значи трябва да пренапиша целия текст?', 'So I have to rewrite the whole text?'],
    ['Доцентът', 'Не целия. Изводите ви са верни, но ги пишете в увода, преди да сте ги доказали.', 'Not the whole thing. Your conclusions are correct, but you write them in the introduction before you have proved them.'],
    ['Докторантката', 'А цитатите? Казаха ми, че са твърде много.', 'And the quotations? I was told there are too many.'],
    ['Доцентът', 'Половината могат да отидат в бележки под линия. Искам да чуя вашия глас, не чуждия.', 'Half of them can go into footnotes. I want to hear your voice, not other people\'s.'],
    ['Докторантката', 'Разбрах. Ще ви изпратя нова версия до края на месеца.', 'Understood. I will send you a new version by the end of the month.'],
  ], q: [['What is wrong with the article?', ['The thesis is not substantiated', 'It is too short', 'It has no data']], ['Where should half the quotations go?', ['Into footnotes', 'Into the introduction', 'Into the bibliography']], ['When will the new version be sent?', ['By the end of the month', 'Tomorrow', 'Next year']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Suit someone: устройва ме</h3>
    <p><b>Това ме устройва.</b> = That suits me. <b>Условията не ни устройват.</b> = The terms do not suit us. A useful, neutral way to say yes or no.</p>
    <h3>In the event of: при</h3>
    <p>Contracts use <b>при</b> + noun: <b>при забавяне</b> (in the event of delay), <b>при неизпълнение</b> (in case of non-performance), <b>при нужда</b> (if necessary).</p>
    <h3>Softening a no</h3>
    <p><b>За съжаление не можем да приемем…</b> = Unfortunately we cannot accept… <b>Бихме могли да обсъдим…</b> = We could discuss… <b>Не го приемайте като обида.</b> = Do not take it as an insult.</p>`, [
    L('Bargaining', [
      ['пазаря се', 'to bargain / to haggle', 'to bargain', 'to haggle'],
      ['оферта', 'offer / quote / bid', 'offer', 'quote', 'bid', 'quotation'],
      ['условия', 'terms / conditions', 'terms', 'conditions'],
      ['контраоферта', 'counter-offer', 'counteroffer', 'counter offer'],
      ['сделка', 'deal / transaction', 'deal', 'transaction', 'bargain'],
      ['предварителен', 'preliminary / advance / prior', 'preliminary', 'advance', 'prior'],
    ], [
      ['На пазара винаги се пазаря.', 'At the market I always haggle.', 'I always bargain at the market.', 'I always haggle at the market.'],
      ['Изпратихме им оферта в понеделник.', 'We sent them an offer on Monday.', 'We sent them a quote on Monday.', 'On Monday we sent them an offer.'],
      ['Условията не ни устройват.', 'The terms do not suit us.', 'The conditions do not suit us.', 'The terms are not acceptable to us.'],
      ['Те направиха контраоферта.', 'They made a counter-offer.', 'They made a counteroffer.'],
      ['Сделката е почти сключена.', 'The deal is almost done.', 'The deal has almost been closed.', 'The deal is nearly closed.', 'The deal is almost closed.'],
      ['Искаме предварително плащане от трийсет процента.', 'We want an advance payment of thirty percent.', 'We want a thirty percent advance payment.', 'We require an advance payment of thirty percent.', 'We want a thirty percent deposit.'],
    ]),
    L('Diplomacy', [
      ['дипломатичен', 'diplomatic / tactful', 'diplomatic', 'tactful'],
      ['такт', 'tact / beat (music)', 'tact', 'beat'],
      ['учтив', 'polite / courteous', 'polite', 'courteous'],
      ['деликатен', 'delicate / sensitive', 'delicate', 'sensitive', 'tactful'],
      ['посредник', 'mediator / intermediary / go-between', 'mediator', 'intermediary', 'go-between'],
      ['обида', 'insult / offence', 'insult', 'offence', 'offense', 'hurt'],
    ], [
      ['Отговорът му беше много дипломатичен.', 'His answer was very diplomatic.', 'His reply was very diplomatic.'],
      ['Липсва ѝ такт.', 'She lacks tact.', 'She has no tact.'],
      ['Бъдете учтиви, дори когато не сте съгласни.', 'Be polite even when you do not agree.', 'Be polite, even when you disagree.', 'Be courteous even when you disagree.', '~Бъди учтив, дори когато не си съгласен.'],
      ['Това е деликатен въпрос.', 'This is a delicate question.', 'This is a sensitive issue.', 'This is a delicate matter.', 'It is a delicate issue.'],
      ['Предлагам да използваме посредник.', 'I suggest we use a mediator.', 'I propose using a mediator.', 'I suggest using an intermediary.', 'I suggest using a mediator.'],
      ['Не го приемайте като обида.', 'Do not take it as an insult.', 'Do not take it as an offence.', 'Do not take offence.', '~Не го приемай като обида.'],
    ]),
    L('Reaching a deal', [
      ['клауза', 'clause'],
      ['срок', 'deadline / term / period', 'deadline', 'term', 'period', 'time limit'],
      ['задължение', 'obligation / duty / commitment', 'obligation', 'duty', 'commitment'],
      ['неустойка', 'penalty (in a contract)', 'penalty', 'contractual penalty', 'forfeit'],
      ['подписвам', 'to sign', 'I sign', 'sign'],
      ['изпълнявам', 'to fulfil / to carry out / to perform', 'to fulfil', 'to fulfill', 'to carry out', 'to perform'],
    ], [
      ['Добавихме клауза за непредвидени обстоятелства.', 'We added a clause for unforeseen circumstances.', 'We have added a clause on unforeseen circumstances.', 'We added a clause about unforeseen circumstances.'],
      ['Срокът изтича в петък.', 'The deadline expires on Friday.', 'The deadline is on Friday.', 'The deadline runs out on Friday.', 'The term expires on Friday.'],
      ['Всяка страна има своите задължения.', 'Each party has its obligations.', 'Each side has its own obligations.', 'Each party has its own obligations.', 'Every party has its obligations.'],
      ['При забавяне се плаща неустойка.', 'In case of delay, a penalty is paid.', 'A penalty is payable for delays.', 'In the event of delay a penalty is paid.', 'A penalty is paid in case of delay.'],
      ['Подписахме договора вчера.', 'We signed the contract yesterday.', 'Yesterday we signed the contract.', '=Вчера подписахме договора.'],
      ['Изпълнихме всички условия.', 'We have fulfilled all the conditions.', 'We met all the conditions.', 'We fulfilled all the terms.', 'We have met all the conditions.', 'We fulfilled all the conditions.'],
    ]),
  ], { title: 'Последната цена', lines: [
    ['Купувачът', 'Харесваме вашето сирене, но цената е с двайсет процента над пазарната.', 'We like your cheese, but the price is twenty percent above the market rate.'],
    ['Производителката', 'Защото е от планинско мляко и зрее шест месеца, а не два.', 'Because it is made from mountain milk and matures for six months, not two.'],
    ['Купувачът', 'Клиентите ни не четат етикетите. Гледат цената.', 'Our customers do not read the labels. They look at the price.'],
    ['Производителката', 'Тогава може би не сме за вашите магазини. Без обида.', 'Then perhaps we are not right for your shops. No offence.'],
    ['Купувачът', 'Не бързайте. Ако поръчаме двойно количество, ще свалите ли цената?', 'Do not be hasty. If we order twice the quantity, will you lower the price?'],
    ['Производителката', 'С десет процента, при условие че плащате в срок от трийсет дни.', 'By ten percent, on condition that you pay within thirty days.'],
    ['Купувачът', 'Петнайсет, и добавяме клауза за неустойка при забавено плащане.', 'Fifteen, and we add a penalty clause for late payment.'],
    ['Производителката', 'Дванайсет. И това е последната ми цена.', 'Twelve. And that is my final price.'],
  ], q: [['Why is the cheese more expensive?', ['It matures longer and uses mountain milk', 'It is imported', 'It is organic']], ['What does the buyer offer?', ['To order twice the quantity', 'To pay in advance', 'To sign for ten years']], ['What discount does the producer finally offer?', ['Twelve percent', 'Ten percent', 'Fifteen percent']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Detained, convicted, acquitted</h3>
    <p>Legal Bulgarian is full of participles: <b>задържан</b> (detained), <b>обвинен</b> (charged), <b>осъден</b> (convicted), <b>оправдан</b> (acquitted), <b>заведено дело</b> (a case brought).</p>
    <h3>Take into account</h3>
    <p><b>вземам предвид</b> = to take into account: <b>Съдът взе предвид смекчаващите обстоятелства.</b> <b>поради</b> = because of, due to: <b>поради липса на доказателства</b>.</p>
    <h3>Suspended</h3>
    <p><b>условно</b> = conditionally: <b>две години условно</b> = a two-year suspended sentence. <b>ефективно</b> = to be served: <b>три години ефективно</b>.</p>`, [
    L('Trials', [
      ['процес', 'trial / process', 'trial', 'process', 'proceedings'],
      ['обвиняем', 'the accused / defendant', 'accused', 'defendant'],
      ['обвинение', 'charge / accusation / prosecution', 'charge', 'accusation', 'indictment'],
      ['защита', 'defence / protection', 'defence', 'defense', 'protection'],
      ['заседател', 'lay judge / juror', 'lay judge', 'juror'],
      ['дело', 'case (in court) / lawsuit / deed', 'case', 'lawsuit', 'deed', 'matter'],
    ], [
      ['Процесът продължи три години.', 'The trial lasted three years.', 'The trial went on for three years.'],
      ['Обвиняемият отрече всичко.', 'The defendant denied everything.', 'The accused denied everything.'],
      ['Обвинението е за измама.', 'The charge is fraud.', 'The charge is for fraud.', 'He is charged with fraud.', 'The accusation is of fraud.'],
      ['Защитата поиска отлагане на делото.', 'The defence asked for the case to be postponed.', 'The defense requested a postponement of the case.', 'The defence requested an adjournment.', 'The defence asked for an adjournment of the case.'],
      ['Съдебните заседатели се оттеглиха.', 'The lay judges withdrew.', 'The jurors withdrew.', 'The jurors retired.', 'The lay judges retired.'],
      ['Делото е заведено от съседите.', 'The case was brought by the neighbours.', 'The lawsuit was filed by the neighbours.', 'The neighbours filed the lawsuit.', 'The case was brought by the neighbors.'],
    ]),
    L('Evidence', [
      ['улика', 'clue / piece of evidence', 'clue', 'piece of evidence', 'lead'],
      ['показания', 'testimony / statement', 'testimony', 'statement', 'evidence'],
      ['алиби', 'alibi'],
      ['отпечатък', 'print / imprint / fingerprint', 'print', 'imprint', 'fingerprint'],
      ['експертиза', 'expert examination / forensic report', 'expert examination', 'forensic report', 'expert report'],
      ['заподозрян', 'suspect / suspected', 'suspect', 'suspected'],
    ], [
      ['Няма нито една улика срещу него.', 'There is not a single piece of evidence against him.', 'There is not one clue against him.', 'There is no evidence at all against him.'],
      ['Свидетелката даде показания пред съда.', 'The witness testified in court.', 'The witness gave testimony before the court.', 'The witness gave evidence in court.', 'The witness testified before the court.'],
      ['Алибито му не издържа.', 'His alibi did not hold up.', 'His alibi did not stand up.', 'His alibi fell apart.'],
      ['Откриха пръстовите му отпечатъци на ножа.', 'They found his fingerprints on the knife.', 'His fingerprints were found on the knife.'],
      ['Експертизата потвърди версията на полицията.', "The expert report confirmed the police's version.", 'The forensic examination confirmed the police version.', 'The expert report confirmed the version of the police.'],
      ['Заподозреният е задържан за двайсет и четири часа.', 'The suspect has been detained for twenty-four hours.', 'The suspect is being held for twenty-four hours.', 'The suspect was detained for twenty-four hours.'],
    ]),
    L('Legal argument', [
      ['умисъл', 'intent / premeditation', 'intent', 'premeditation', 'intention'],
      ['смекчаващ', 'mitigating / softening', 'mitigating', 'softening', 'extenuating'],
      ['обжалвам', 'to appeal (against)', 'to appeal', 'to appeal against'],
      ['оправдавам', 'to acquit / to justify / to excuse', 'to acquit', 'to justify', 'to excuse'],
      ['осъждам', 'to convict / to sentence / to condemn', 'to convict', 'to sentence', 'to condemn'],
      ['законен', 'legal / lawful / legitimate', 'legal', 'lawful', 'legitimate'],
    ], [
      ['Прокуратурата трябва да докаже умисъл.', 'The prosecution must prove intent.', 'The prosecution has to prove intent.', 'The prosecutors must prove premeditation.'],
      ['Съдът взе предвид смекчаващите обстоятелства.', 'The court took the mitigating circumstances into account.', 'The court took into account the mitigating circumstances.', 'The court considered the mitigating circumstances.'],
      ['Ще обжалваме присъдата.', 'We will appeal the sentence.', 'We will appeal against the verdict.', 'We are going to appeal the verdict.', 'We will appeal the verdict.'],
      ['Съдът го оправда поради липса на доказателства.', 'The court acquitted him for lack of evidence.', 'The court acquitted him due to lack of evidence.', 'He was acquitted for lack of evidence.'],
      ['Осъдиха я на две години условно.', 'She was given a two-year suspended sentence.', 'They gave her two years suspended.', 'She was sentenced to two years, suspended.', 'She got a two-year suspended sentence.'],
      ['Действията му бяха напълно законни.', 'His actions were completely legal.', 'His actions were entirely lawful.', 'His actions were fully legal.'],
    ]),
  ], { title: 'Последната дума', lines: [
    ['Съдията', 'Подсъдими, имате право на последна дума.', 'Defendant, you have the right to a final word.'],
    ['Подсъдимият', 'Госпожо съдия, аз не съм крадец. Взех парите, за да платя операцията на дъщеря си.', 'Your Honour, I am not a thief. I took the money to pay for my daughter\'s operation.'],
    ['Прокурорката', 'Това не променя факта, че сте ги взели без разрешение.', 'That does not change the fact that you took it without permission.'],
    ['Адвокатът', 'Но е смекчаващо обстоятелство. Освен това клиентът ми е върнал всичко.', 'But it is a mitigating circumstance. Besides, my client has paid everything back.'],
    ['Прокурорката', 'Върнал го е, след като е бил разкрит.', 'He paid it back after he was found out.'],
    ['Адвокатът', 'Върнал го е, преди да има обвинение. Това е в показанията на самия работодател.', 'He paid it back before there was any charge. That is in the testimony of the employer himself.'],
    ['Съдията', 'Съдът ще вземе предвид всички обстоятелства. Присъдата ще бъде обявена в петък.', 'The court will take all the circumstances into account. The verdict will be announced on Friday.'],
    ['Подсъдимият', 'Каквото и да реши съдът, дъщеря ми е жива. Това ми стига.', 'Whatever the court decides, my daughter is alive. That is enough for me.'],
  ], q: [['Why did the defendant take the money?', ['To pay for his daughter\'s operation', 'To buy a car', 'To pay a debt']], ['What does the lawyer say about the money?', ['It was paid back before any charge', 'It was never taken', 'It was a gift']], ['When will the verdict be announced?', ['On Friday', 'Today', 'Next month']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Must have been: трябва да е</h3>
    <p>For a confident guess, use <b>трябва да е</b> or <b>сигурно е</b>: <b>Трябва да е бил вкъщи.</b> = He must have been at home. <b>Сигурно е забравил.</b> = He must have forgotten.</p>
    <h3>Constantly confirmed</h3>
    <p>The <b>се</b> passive describes ongoing processes: <b>Теорията постоянно се потвърждава.</b> The <b>съм</b> passive describes a result: <b>Теорията е потвърдена.</b></p>
    <h3>Odds and chances</h3>
    <p><b>едно на милион</b> = one in a million, <b>петдесет на петдесет</b> = fifty-fifty, <b>с голяма вероятност</b> = very probably.</p>`, [
    L('Method', [
      ['метод', 'method'],
      ['измервам', 'to measure', 'I measure', 'measure'],
      ['проба', 'sample / test / trial', 'sample', 'test', 'trial', 'specimen'],
      ['контролна група', 'control group'],
      ['точност', 'accuracy / precision / punctuality', 'accuracy', 'precision', 'punctuality'],
      ['лаборатория', 'laboratory / lab', 'laboratory', 'lab'],
    ], [
      ['Научният метод изисква проверка.', 'The scientific method requires verification.', 'The scientific method requires testing.', 'The scientific method demands verification.'],
      ['Измерихме температурата всеки час.', 'We measured the temperature every hour.', 'We took the temperature every hour.'],
      ['Пробите бяха изпратени в лабораторията.', 'The samples were sent to the laboratory.', 'The samples were sent to the lab.'],
      ['Контролната група не получи лекарството.', 'The control group did not receive the drug.', 'The control group did not get the medicine.', 'The control group did not receive the medicine.'],
      ['Точността на измерването е много висока.', 'The accuracy of the measurement is very high.', 'The precision of the measurement is very high.', 'The measurement is very accurate.'],
    ]),
    L('Proof', [
      ['доказан', 'proven / proved', 'proven', 'proved'],
      ['теория', 'theory'],
      ['закономерност', 'pattern / regularity / law (of nature)', 'pattern', 'regularity', 'law'],
      ['потвърждавам', 'to confirm', 'I confirm', 'confirm'],
      ['очевиден', 'obvious / evident', 'obvious', 'evident', 'clear'],
      ['твърдение', 'claim / statement / assertion', 'claim', 'statement', 'assertion'],
    ], [
      ['Това е научно доказан факт.', 'This is a scientifically proven fact.', 'It is a scientifically proven fact.', 'That is a scientifically proven fact.'],
      ['Теорията на еволюцията постоянно се потвърждава.', 'The theory of evolution is constantly being confirmed.', 'The theory of evolution is confirmed again and again.', 'The theory of evolution keeps being confirmed.'],
      ['Учените откриха интересна закономерност.', 'The scientists discovered an interesting pattern.', 'Scientists have found an interesting pattern.', 'The scientists found an interesting regularity.', 'Scientists discovered an interesting pattern.'],
      ['Резултатите потвърдиха хипотезата.', 'The results confirmed the hypothesis.'],
      ['Отговорът е очевиден.', 'The answer is obvious.', 'The answer is evident.'],
      ['Това твърдение не е подкрепено с данни.', 'This claim is not supported by data.', 'This statement is not backed by data.', 'This claim is not backed up by data.'],
    ]),
    L('Doubt', [
      ['съмнение', 'doubt / suspicion', 'doubt', 'suspicion'],
      ['скептичен', 'sceptical / skeptical', 'sceptical', 'skeptical'],
      ['несигурност', 'uncertainty / insecurity', 'uncertainty', 'insecurity'],
      ['предположение', 'assumption / guess / supposition', 'assumption', 'guess', 'supposition'],
      ['заблуда', 'misconception / delusion / fallacy', 'misconception', 'delusion', 'fallacy'],
      ['вероятност', 'probability / likelihood', 'probability', 'likelihood', 'chance'],
    ], [
      ['Нямам никакво съмнение.', 'I have no doubt whatsoever.', 'I have no doubt at all.', 'I do not have any doubt.', 'I have no doubts at all.'],
      ['Скептичен съм към тези резултати.', 'I am sceptical about these results.', 'I am skeptical of these results.', 'I am sceptical of these results.', '~Скептична съм към тези резултати.'],
      ['Науката винаги работи с известна несигурност.', 'Science always works with a degree of uncertainty.', 'Science always works with some uncertainty.', 'Science always involves a certain amount of uncertainty.'],
      ['Това е само предположение.', 'This is only an assumption.', 'It is just a guess.', 'That is only a supposition.', 'It is only an assumption.'],
      ['Това е широко разпространена заблуда.', 'This is a widespread misconception.', 'It is a common misconception.', 'That is a widespread fallacy.'],
      ['Вероятността е едно на милион.', 'The probability is one in a million.', 'The chances are one in a million.', 'The odds are one in a million.'],
    ]),
  ], { title: 'Чудото, което не беше', lines: [
    ['Журналистът', 'Една фирма твърди, че нейният чай лекува безсъние. Вие какво мислите?', 'A company claims its tea cures insomnia. What do you think?'],
    ['Професорката', 'Мисля, че твърдението не е подкрепено с никакви данни.', 'I think the claim is not supported by any data.'],
    ['Журналистът', 'Но имат хиляди доволни клиенти.', 'But they have thousands of satisfied customers.'],
    ['Професорката', 'Доволните клиенти не са доказателство. Хората, които не са спали по-добре, просто не пишат.', 'Satisfied customers are not proof. The people who did not sleep better simply do not write.'],
    ['Журналистът', 'Как бихте проверили дали чаят действа?', 'How would you check whether the tea works?'],
    ['Професорката', 'Две групи, едната пие чая, другата — обикновена вода със същия вкус. Никой не знае кой какво пие.', 'Two groups, one drinks the tea, the other ordinary water with the same taste. Nobody knows who is drinking what.'],
    ['Журналистът', 'А ако резултатите са еднакви?', 'And if the results are the same?'],
    ['Професорката', 'Тогава чаят е просто топла напитка преди сън. Което, между другото, също помага.', 'Then the tea is just a warm drink before bed. Which, by the way, also helps.'],
  ], q: [['What does the company claim?', ['Its tea cures insomnia', 'Its tea helps you lose weight', 'Its tea prevents colds']], ['Why are satisfied customers not proof?', ['Unhappy customers do not write', 'They are paid', 'There are too few']], ['What method does the professor describe?', ['A blind test with a control group', 'A survey of customers', 'Asking doctors']]] }),

  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs</h3>
    <p>Proverbs keep old forms and word order: <b>Която крава мучи много, мляко не дава.</b> <b>Бързата работа — срам за майстора.</b> Learn them whole; do not translate them word by word.</p>
    <h3>Body idioms</h3>
    <p>Many idioms use the body: <b>на четири очи</b> (in private), <b>с две ръце</b> (wholeheartedly), <b>от глава до пети</b> (from head to toe), <b>на един дъх</b> (in one go).</p>
    <h3>Vegetables and animals</h3>
    <p><b>Не продавай краставици на краставичар.</b> = Do not try to teach an expert. <b>Правиш от мухата слон.</b> = You are making a mountain out of a molehill (literally “an elephant out of a fly”).</p>`, [
    L('Proverbs', [
      ['пословица', 'proverb'],
      ['поговорка', 'saying / adage', 'saying', 'adage'],
      ['мъдрост', 'wisdom'],
      ['народен', "folk / people's / national", 'folk', "people's", 'national', 'popular'],
      ['круша', 'pear / pear tree', 'pear', 'pear tree'],
      ['дърво', 'tree / wood', 'tree', 'wood'],
    ], [
      ['Крушата не пада по-далеч от дървото.', 'The apple does not fall far from the tree.', 'Like father, like son.', 'The pear does not fall far from the tree.'],
      ['Бързата работа — срам за майстора.', 'Haste makes waste.', 'More haste, less speed.', 'Hasty work shames the master.'],
      ['Която крава мучи много, мляко не дава.', 'The cow that moos a lot gives no milk.', 'Barking dogs seldom bite.', 'Empty vessels make the most noise.'],
      ['Тази пословица е от Родопите.', 'This proverb is from the Rhodopes.', 'This proverb comes from the Rhodopes.'],
      ['Народната мъдрост казва, че утрото е по-мъдро от вечерта.', 'Folk wisdom says the morning is wiser than the evening.', 'Folk wisdom says that morning is wiser than evening.', 'Popular wisdom says that the morning is wiser than the evening.'],
      ['Баба ми говори само с поговорки.', 'My grandmother talks only in sayings.', 'My grandma speaks only in sayings.', 'My grandmother speaks only in proverbs.', 'My grandmother talks only in proverbs.'],
    ]),
    L('Body idioms', [
      ['на един дъх', 'in one go / in one breath', 'in one go', 'in one breath', 'in one sitting'],
      ['с две ръце', 'wholeheartedly / with both hands', 'wholeheartedly', 'with both hands', 'fully'],
      ['на косъм', 'by a hair / by a whisker', 'by a hair', 'by a whisker', 'narrowly'],
      ['с отворени обятия', 'with open arms'],
      ['от глава до пети', 'from head to toe', 'from head to foot'],
      ['на четири очи', 'in private / face to face', 'in private', 'face to face', 'one on one', 'privately'],
    ], [
      ['Прочетох книгата на един дъх.', 'I read the book in one go.', 'I read the book in one sitting.', 'I read the book in one breath.'],
      ['Подкрепям идеята с две ръце.', 'I support the idea wholeheartedly.', 'I fully support the idea.', 'I support the idea with both hands.'],
      ['Отървахме се на косъм.', 'We escaped by a hair.', 'We had a narrow escape.', 'We escaped by a whisker.', 'We got away by the skin of our teeth.'],
      ['Посрещнаха ни с отворени обятия.', 'They welcomed us with open arms.', 'They received us with open arms.', 'We were welcomed with open arms.'],
      ['Беше мокър от глава до пети.', 'He was wet from head to toe.', 'He was soaked from head to toe.', 'He was soaking wet from head to toe.', '~Беше мокра от глава до пети.'],
      ['Искам да говоря с теб на четири очи.', 'I want to talk to you in private.', 'I want to speak with you face to face.', 'I want to talk to you privately.', 'I want to talk to you one on one.', 'I want to speak to you in private.'],
    ]),
    L('Everyday idioms', [
      ['писна ми', 'I am fed up / I am sick of it', 'I am fed up', 'I am sick of it', 'I have had enough'],
      ['по мед и масло', 'swimmingly / like clockwork', 'swimmingly', 'like clockwork', 'smoothly'],
      ['бия на очи', 'to stand out / to catch the eye', 'to stand out', 'to catch the eye'],
      ['правя от мухата слон', 'to make a mountain out of a molehill'],
      ['продавам краставици на краставичар', 'to teach an expert his own trade', 'to teach your grandmother to suck eggs'],
      ['ни лук ял, ни лук мирисал', 'as if butter would not melt in his mouth / playing innocent', 'playing innocent', 'as innocent as a lamb'],
    ], [
      ['Писна ми от твоите оплаквания.', 'I am sick of your complaints.', 'I am fed up with your complaining.', 'I am tired of your complaints.', 'I am fed up with your complaints.'],
      ['Засега всичко върви по мед и масло.', 'So far everything is going swimmingly.', 'So far everything is going like clockwork.', 'So far everything is going smoothly.', 'So far, everything is going perfectly.'],
      ['Червената ѝ рокля биеше на очи.', 'Her red dress stood out.', 'Her red dress caught the eye.', 'Her red dress was eye-catching.'],
      ['Не прави от мухата слон!', 'Do not make a mountain out of a molehill!', '~Не правете от мухата слон!'],
      ['Не продавай краставици на краставичар!', 'Do not teach your grandmother to suck eggs!', 'Do not try to teach an expert!', 'Do not teach a fish to swim!'],
      ['Седи там, ни лук ял, ни лук мирисал.', 'He sits there as if butter would not melt in his mouth.', 'He is sitting there looking as innocent as a lamb.', 'He sits there as if he had nothing to do with it.', 'She sits there as if butter would not melt in her mouth.'],
    ]),
  ], { title: 'Бабините поговорки', lines: [
    ['Калин', 'Бабо, утре имам изпит, а нищо не съм учил. Писна ми!', 'Grandma, I have an exam tomorrow and I have not studied anything. I am fed up!'],
    ['Баба Радка', 'Утрото е по-мъдро от вечерта. Лягай си.', 'The morning is wiser than the evening. Go to bed.'],
    ['Калин', 'Ако си легна, утре ще се проваля.', 'If I go to bed, I will fail tomorrow.'],
    ['Баба Радка', 'Бързата работа — срам за майстора. Цял семестър си бил на купони, а сега искаш за една нощ.', 'Haste makes waste. You have been at parties all semester, and now you want to do it in one night.'],
    ['Калин', 'Бабо, не прави от мухата слон. Само два купона бяха.', 'Grandma, do not make a mountain out of a molehill. There were only two parties.'],
    ['Баба Радка', 'Седиш сега пред мен, ни лук ял, ни лук мирисал.', 'Now you sit in front of me as if butter would not melt in your mouth.'],
    ['Калин', 'Добре, признавам. Бяха пет. Но съм прочел учебника на един дъх!', 'All right, I admit it. There were five. But I read the textbook in one go!'],
    ['Баба Радка', 'Тогава си лягай. Които много учи, много знае — но които спи, по-добре помни.', 'Then go to bed. Whoever studies a lot knows a lot — but whoever sleeps remembers better.'],
  ], q: [['What does Kalin have tomorrow?', ['An exam', 'A party', 'A job interview']], ['How many parties were there really?', ['Five', 'Two', 'None']], ['What is Grandma\'s final advice?', ['Go to bed', 'Study all night', 'Drink coffee']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Little words that carry tone</h3>
    <p><b>бе</b> and <b>ма</b> (to a woman) add familiarity, sometimes impatience: <b>Ела бе!</b> <b>де</b> pushes: <b>Кажи де!</b> = Go on, tell me! <b>абе</b> starts a casual remark: <b>Абе, остави го.</b> Use them only with friends.</p>
    <h3>Spoken shortcuts</h3>
    <p>In speech <b>какво</b> becomes <b>кво</b>, <b>защото</b> becomes <b>щото</b>, <b>хайде</b> becomes <b>айде</b>, <b>здравей</b> becomes <b>здрасти</b>. Never write them in a formal text.</p>
    <h3>Borrowed slang</h3>
    <p>Bulgarian slang borrows freely: <b>мерси</b> (French), <b>кеф</b> and <b>майтап</b> (Turkish), <b>кофти</b> (unknown origin, “lousy”).</p>`, [
    L('Fillers', [
      ['ами', 'well / so (spoken)', 'well', 'so', 'um'],
      ['абе', 'hey / oh well (very informal)', 'hey', 'oh well', 'come on'],
      ['значи', 'so / I mean / it means', 'so', 'I mean', 'it means'],
      ['нали', "right? / isn't it?", 'right', "isn't it", "don't you"],
      ['бе', 'hey / come on (informal particle)', 'hey', 'come on'],
      ['де', 'go on / come on / then (particle)', 'go on', 'come on', 'then'],
    ], [
      ['Ами, не знам какво да ти кажа.', 'Well, I do not know what to tell you.', 'Well, I do not know what to say to you.', 'Well, I do not know what to say.'],
      ['Абе, остави го!', 'Oh, forget it!', 'Come on, leave it!', 'Hey, leave it!', 'Oh, leave it!', 'Oh, let it go!'],
      ['Значи, утре в осем, нали?', 'So, tomorrow at eight, right?', 'So, tomorrow at eight, OK?', 'So tomorrow at eight, right?'],
      ['Ела бе, какво чакаш?', 'Come on, what are you waiting for?', 'Come here, what are you waiting for?'],
      ['Кажи де!', 'Come on, tell me!', 'Go on, tell me!', 'Say it then!', 'Go on, say it!'],
      ['Хубаво е, нали?', 'It is nice, is it not?', 'Nice, right?', 'It is lovely, is it not?', 'It is nice, right?'],
    ]),
    L('Slang', [
      ['яко', 'cool / awesome (slang)', 'cool', 'awesome', 'great'],
      ['готин', 'cool / nice (slang)', 'cool', 'nice', 'good-looking'],
      ['майтап', 'joke / fun (slang)', 'joke', 'fun', 'laugh'],
      ['кеф', 'pleasure / fun / mood (slang)', 'pleasure', 'fun', 'mood'],
      ['пич', 'guy / dude (slang)', 'guy', 'dude', 'bloke'],
      ['кофти', 'lousy / rotten / bad (slang)', 'lousy', 'rotten', 'crappy'],
    ], [
      ['Беше много яко!', 'It was really cool!', 'It was awesome!', 'It was great!', 'It was so cool!'],
      ['Новият ти колега е много готин.', 'Your new colleague is really nice.', 'Your new colleague is very cool.', 'Your new colleague is really cool.'],
      ['Не се сърди, беше на майтап.', 'Do not be angry, it was a joke.', 'Do not be cross, I was joking.', 'Do not be mad, it was just a joke.', 'Do not get angry, I was only kidding.'],
      ['Голям кеф е да се разходиш сутрин край морето.', 'It is a real pleasure to walk by the sea in the morning.', 'Walking by the sea in the morning is great fun.', 'It is a great pleasure to take a walk by the sea in the morning.'],
      ['Този пич е от нашия квартал.', 'That guy is from our neighbourhood.', 'This guy is from our neighbourhood.', 'That dude is from our neighborhood.', 'That guy is from our area.'],
      ['Кофти ден, всичко се обърка.', 'Lousy day, everything went wrong.', 'Bad day, everything went wrong.', 'What a rotten day, everything went wrong.'],
    ]),
    L('Spoken shortcuts', [
      ['щото', "'cause / because (spoken)", 'because', 'cause'],
      ['кво', 'what (spoken)', 'what'],
      ['айде', "come on / let's (spoken)", 'come on', "let's"],
      ['ей', 'hey'],
      ['егати', 'what a…! / damn (exclamation)', 'what a', 'damn'],
      ['мерси', 'thanks (informal)', 'thanks', 'cheers'],
    ], [
      ['Не дойдох, щото валеше.', 'I did not come because it was raining.', 'I did not come cause it was raining.', 'I did not come, because it was raining.'],
      ['Кво правиш?', 'What are you doing?', "What's up?", 'What are you up to?'],
      ['Айде, че закъсняваме!', 'Come on, we are late!', 'Come on, we are going to be late!', 'Hurry up, we are late!'],
      ['Ей, ти! Ела тук!', 'Hey, you! Come here!', 'Hey you! Come here!'],
      ['Егати жегата днес!', 'What a heat wave today!', 'It is so hot today!', 'What heat today!', 'What a scorcher today!'],
      ['Мерси, много мило от твоя страна.', 'Thanks, that is very kind of you.', 'Thanks, very kind of you.', 'Thanks, that is really nice of you.'],
    ]),
  ], { title: 'В маршрутката', lines: [
    ['Калин', 'Ей, Пламене! Кво правиш тук бе?', 'Hey, Plamen! What are you doing here?'],
    ['Пламен', 'Абе, колата пак ми е в сервиза. Кофти история.', 'Oh, my car is in the garage again. Lousy business.'],
    ['Калин', 'Пак ли? Нали я оправиха миналия месец?', 'Again? Did they not fix it last month?'],
    ['Пламен', 'Оправиха я, ама за две седмици. После пак се развали.', 'They fixed it, but for two weeks. Then it broke down again.'],
    ['Калин', 'Айде, продай я тая кола и си купи колело. Голям кеф е.', 'Come on, sell that car and buy a bike. It is great fun.'],
    ['Пламен', 'Колело? През зимата? Ти на майтап ли го казваш?', 'A bike? In winter? Are you joking?'],
    ['Калин', 'Ами, донякъде. Но аз карам и през зимата.', 'Well, partly. But I ride in winter too.'],
    ['Пламен', 'Ти си луд, бе. Ама готин луд.', 'You are crazy. But a cool kind of crazy.'],
  ], q: [['Why is Plamen on public transport?', ['His car is at the garage again', 'He sold his car', 'He lost his licence']], ['What does Kalin suggest?', ['Selling the car and buying a bike', 'Buying a new car', 'Taking a taxi']], ['When does Kalin cycle?', ['In winter too', 'Only in summer', 'Never']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Poetic word order</h3>
    <p>Poems move words freely and drop articles: Botev's <b>Тоз, който падне в бой за свобода, той не умира</b> = He who falls in battle for freedom does not die. Note the old short form <b>тоз</b> for <b>този</b>.</p>
    <h3>Simile and metaphor</h3>
    <p><b>като</b> makes a simile: <b>смел като лъв</b>. A metaphor drops it: <b>Той е лъв.</b> Poets also use the vocative: <b>Родино!</b>, <b>Майко!</b></p>
    <h3>Stress decides meaning</h3>
    <p>Some words differ only in stress: <b>въ́лна</b> (wool) and <b>вълна́</b> (wave), <b>па́ра</b> (steam) and <b>пара́</b> (a coin). Poets play with this; dictionaries mark it.</p>`, [
    L('Reading poems', [
      ['стих', 'line (of verse) / verse', 'line', 'verse'],
      ['строфа', 'stanza / verse', 'stanza', 'verse'],
      ['рима', 'rhyme'],
      ['ритъм', 'rhythm'],
      ['поезия', 'poetry'],
      ['сборник', 'collection / anthology', 'collection', 'anthology'],
    ], [
      ['Всеки стих има по осем срички.', 'Every line has eight syllables.', 'Each line has eight syllables.'],
      ['Стихотворението се състои от четири строфи.', 'The poem consists of four stanzas.', 'The poem has four stanzas.', 'The poem is made up of four stanzas.'],
      ['Римата е проста, но звучи красиво.', 'The rhyme is simple, but it sounds beautiful.', 'The rhyme is simple but sounds beautiful.', 'The rhyme is simple but it sounds beautiful.'],
      ['Ритъмът напомня народна песен.', 'The rhythm is reminiscent of a folk song.', 'The rhythm recalls a folk song.', 'The rhythm resembles a folk song.'],
      ['Поезията не се чете бързо.', 'Poetry is not read quickly.', 'Poetry should not be read fast.', 'You do not read poetry quickly.'],
      ['Подариха ми сборник с любовна поезия.', 'They gave me a collection of love poetry.', 'I was given a collection of love poems.', 'I was given a collection of love poetry.'],
    ]),
    L('Metaphor', [
      ['метафора', 'metaphor'],
      ['сравнение', 'comparison / simile', 'comparison', 'simile'],
      ['образ', 'image / figure / character', 'image', 'figure', 'character'],
      ['олицетворение', 'personification / embodiment', 'personification', 'embodiment'],
      ['алегория', 'allegory'],
      ['подтекст', 'subtext'],
    ], [
      ['Морето тук е метафора на смъртта.', 'Here the sea is a metaphor for death.', 'The sea here is a metaphor for death.'],
      ['Изразът „като лъв“ е сравнение, а не метафора.', 'The phrase "like a lion" is a simile, not a metaphor.', 'The expression "like a lion" is a simile, not a metaphor.'],
      ['Поетът създава много силни образи.', 'The poet creates very powerful images.', 'The poet creates very strong images.', 'The poet creates very vivid images.'],
      ['В приказката животните говорят — това е олицетворение.', 'In the fairy tale the animals talk; that is personification.', 'In the fairy tale the animals speak, which is personification.', 'In the fairy tale, the animals talk: that is personification.', 'In the fairy tale the animals talk, which is personification.'],
      ['Романът е алегория на тоталитаризма.', 'The novel is an allegory of totalitarianism.', 'The novel is an allegory for totalitarianism.'],
      ['Важното е в подтекста.', 'What matters is in the subtext.', 'The important thing is in the subtext.', 'The important part is in the subtext.'],
    ]),
    L('The sound of language', [
      ['звук', 'sound'],
      ['мелодия', 'melody / tune', 'melody', 'tune'],
      ['интонация', 'intonation'],
      ['ударение', 'stress (in a word) / accent', 'stress', 'accent', 'emphasis'],
      ['съзвучие', 'harmony of sounds / consonance', 'harmony', 'consonance', 'assonance'],
      ['алитерация', 'alliteration'],
    ], [
      ['Обичам звука на този език.', 'I love the sound of this language.', 'I like the sound of this language.'],
      ['Българският има своя мелодия.', 'Bulgarian has its own melody.', 'Bulgarian has a melody of its own.'],
      ['Интонацията променя смисъла на въпроса.', 'Intonation changes the meaning of the question.', 'The intonation changes the meaning of the question.'],
      ['Ударението във „вода“ е на последната сричка.', 'The stress in "voda" is on the last syllable.', 'In "voda" the stress is on the last syllable.'],
      ['В стиха има красиво съзвучие.', 'There is a beautiful harmony of sounds in the line.', 'The line has a beautiful consonance.', 'There is beautiful consonance in the verse.'],
      ['Алитерацията прави стиха по-запомнящ се.', 'Alliteration makes the line more memorable.', 'The alliteration makes the verse more memorable.', 'Alliteration makes the verse more memorable.'],
    ]),
  ], { title: 'Часът по литература', lines: [
    ['Учителката', 'Кой ще прочете първата строфа на глас?', 'Who will read the first stanza aloud?'],
    ['Ния', 'Аз. „Тоз, който падне в бой за свобода, той не умира…“', 'I will. “He who falls in battle for freedom, he does not die…”.'],
    ['Учителката', 'Благодаря. Защо поетът казва „не умира“, след като човекът е загинал?', 'Thank you. Why does the poet say “does not die” when the man has been killed?'],
    ['Калин', 'Защото живее в паметта на хората. Това е метафора.', 'Because he lives on in people\'s memory. It is a metaphor.'],
    ['Учителката', 'Точно така. А какво още „плаче“ за него в стихотворението?', 'Exactly. And what else “weeps” for him in the poem?'],
    ['Ния', 'Земята и небето, природата. Това е олицетворение.', 'The earth and the sky, nature. That is personification.'],
    ['Учителката', 'Отлично. Ботев е бил на двайсет и осем години, когато е загинал.', 'Excellent. Botev was twenty-eight years old when he was killed.'],
    ['Калин', 'На двайсет и осем… А ние си мислим, че имаме цял живот пред себе си.', 'Twenty-eight… And we think we have our whole lives ahead of us.'],
  ], q: [['Whose poem are they reading?', ['Botev\'s', 'Vazov\'s', 'Elin Pelin\'s']], ['Why does the poet say the man "does not die"?', ['He lives on in people\'s memory', 'He was not really killed', 'He became a saint']], ['How old was Botev when he died?', ['Twenty-eight', 'Forty', 'Eighteen']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>As if it were yesterday</h3>
    <p><b>сякаш</b> + past tense: <b>Помня го, сякаш беше вчера.</b> = I remember it as if it were yesterday.</p>
    <h3>Must not: не бива да</h3>
    <p><b>не бива да</b> = must not, should not (morally): <b>Имената им не бива да потъват в забрава.</b> It is stronger than <b>не трябва да</b>.</p>
    <h3>Second of June</h3>
    <p>On <b>2 юни</b>, Botev's day, sirens sound at noon across Bulgaria and people stand still for a minute in memory of those who died for the country's freedom.</p>`, [
    L('Remembrance', [
      ['памет', 'memory (faculty) / remembrance', 'memory', 'remembrance'],
      ['помня', 'to remember', 'I remember', 'remember'],
      ['паметна плоча', 'memorial plaque / commemorative plaque', 'memorial plaque', 'plaque'],
      ['годишнина', 'anniversary'],
      ['почитам', 'to honour / to pay tribute to', 'to honour', 'to honor', 'to pay tribute to', 'to revere'],
      ['забрава', 'oblivion'],
    ], [
      ['Паметта ми вече не е като преди.', 'My memory is not what it used to be.', 'My memory is not like it was.', 'My memory is no longer what it was.'],
      ['Помня го, сякаш беше вчера.', 'I remember it as if it were yesterday.', 'I remember it like it was yesterday.', 'I remember it as if it was yesterday.'],
      ['На сградата има паметна плоча.', 'There is a memorial plaque on the building.', 'The building has a memorial plaque.', 'There is a commemorative plaque on the building.'],
      ['Днес е годишнината от смъртта на Ботев.', "Today is the anniversary of Botev's death.", 'Today is the anniversary of the death of Botev.'],
      ['Всяка година почитаме паметта на загиналите.', 'Every year we honour the memory of the fallen.', 'Every year we honor the memory of those who died.', 'Every year we pay tribute to the memory of the fallen.'],
      ['Имената им не бива да потъват в забрава.', 'Their names must not sink into oblivion.', 'Their names must not be forgotten.', 'Their names should not fall into oblivion.'],
    ]),
    L('History', [
      ['исторически', 'historical / historic', 'historical', 'historic'],
      ['архив', 'archive / archives', 'archive', 'archives', 'records'],
      ['свидетелство', 'testimony / evidence / certificate', 'testimony', 'evidence', 'record', 'certificate'],
      ['епоха', 'era / epoch / age', 'era', 'epoch', 'age', 'period'],
      ['режим', 'regime / mode / routine', 'regime', 'mode', 'routine'],
      ['репресии', 'repression / persecution', 'repression', 'repressions', 'persecution'],
    ], [
      ['Това е историческо събитие.', 'This is a historic event.', 'It is a historic event.', 'This is a historical event.'],
      ['Документите се пазят в държавния архив.', 'The documents are kept in the state archive.', 'The documents are kept in the national archives.', 'The documents are kept in the State Archives.'],
      ['Писмата са безценно свидетелство за епохата.', 'The letters are a priceless testimony of the era.', 'The letters are an invaluable record of the era.', 'The letters are priceless evidence of the period.'],
      ['Комунистическият режим падна през хиляда деветстотин осемдесет и девета година.', 'The communist regime fell in nineteen eighty-nine.', 'The communist regime fell in 1989.'],
      ['Много семейства са преживели репресии.', 'Many families have suffered repression.', 'Many families went through repression.', 'Many families experienced repression.'],
      ['Всяка епоха има своите герои.', 'Every era has its heroes.', 'Each era has its own heroes.', 'Every age has its heroes.', 'Every era has its own heroes.'],
    ]),
    L('What we leave behind', [
      ['наследство', 'inheritance / heritage / legacy', 'inheritance', 'heritage', 'legacy'],
      ['завещание', 'will / testament', 'will', 'testament'],
      ['потомци', 'descendants / offspring', 'descendants', 'offspring'],
      ['следа', 'trace / track / mark', 'trace', 'track', 'mark', 'footprint'],
      ['оставям', 'to leave (behind) / to let', 'to leave', 'to leave behind', 'to let'],
      ['предавам', 'to pass on / to hand over / to betray', 'to pass on', 'to hand over', 'to betray', 'to hand down'],
    ], [
      ['Културното наследство трябва да се пази.', 'Cultural heritage must be preserved.', 'Cultural heritage must be protected.', 'The cultural heritage must be preserved.'],
      ['Дядо ми не остави завещание.', 'My grandfather did not leave a will.', 'My grandpa left no will.', 'My grandfather left no will.'],
      ['Какво ще кажат потомците ни за нас?', 'What will our descendants say about us?'],
      ['Всеки човек оставя следа.', 'Every person leaves a mark.', 'Every person leaves a trace.', 'Everyone leaves a mark.'],
      ['Искам да оставя нещо след себе си.', 'I want to leave something behind.', 'I want to leave something behind me.'],
      ['Майка ми ми предаде рецептите на баба.', "My mother passed my grandmother's recipes on to me.", "My mother handed down my grandmother's recipes to me.", "My mum passed grandma's recipes on to me.", "My mother passed on my grandmother's recipes to me."],
    ]),
  ], { title: 'Тетрадката', lines: [
    ['Ния', 'Мамо, намерих в тавана една стара тетрадка. Почеркът е на прадядо.', 'Mum, I found an old notebook in the attic. The handwriting is great-grandpa\'s.'],
    ['Майката', 'Покажи. Боже, това е дневникът му от лагера.', 'Show me. My God, it is his diary from the camp.'],
    ['Ния', 'Какъв лагер?', 'What camp?'],
    ['Майката', 'През петдесетте години го пратили в трудов лагер, защото не искал да даде земята си на кооперативното стопанство.', 'In the fifties they sent him to a labour camp because he would not give his land to the collective farm.'],
    ['Ния', 'Никой не ми е разказвал това.', 'Nobody ever told me that.'],
    ['Майката', 'Баба ти не обичаше да говори за това. Страх я беше дори след деветдесетте.', 'Your grandmother did not like to talk about it. She was afraid even after the nineties.'],
    ['Ния', 'Трябва да го дадем на архива. Или поне да го препишем.', 'We should give it to the archive. Or at least copy it out.'],
    ['Майката', 'Ще го препишеш ти. Това е твоето наследство.', 'You will copy it out. This is your inheritance.'],
  ], q: [['What did Niya find?', ['Her great-grandfather\'s diary', 'Old photos', 'A will']], ['Why was he sent to the camp?', ['He would not give his land to the collective farm', 'He wrote poems', 'He tried to leave the country']], ['What will Niya do with it?', ['Copy it out', 'Sell it', 'Burn it']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>The reported mood</h3>
    <p>Bulgarian marks whether you saw something yourself. Told as witnessed: <b>Той беше в София.</b> Told as heard from others: <b>Той бил в София.</b> = He was in Sofia (so they say). Folk tales are told this way: <b>Имало едно време…</b> = Once upon a time there was…</p>
    <h3>Surprise: the admirative</h3>
    <p>The same forms in the present show surprise at something you have just discovered: <b>Ти си бил много добър готвач!</b> = Why, you are a really good cook!</p>
    <h3>Register</h3>
    <p>Choose the word for the setting: <b>здрасти / здравей / добър ден / уважаеми</b>; <b>кво / какво / моля?</b>; <b>мерси / благодаря / изказвам благодарност</b>.</p>`, [
    L('Register', [
      ['официален', 'formal / official', 'formal', 'official'],
      ['неофициален', 'informal / unofficial', 'informal', 'unofficial', 'casual'],
      ['стилистичен', 'stylistic'],
      ['уместен', 'appropriate / fitting / relevant', 'appropriate', 'fitting', 'relevant', 'suitable'],
      ['учтивост', 'politeness / courtesy', 'politeness', 'courtesy'],
      ['тон', 'tone / ton', 'tone', 'ton'],
    ], [
      ['В официално писмо не се пише „здрасти“.', 'In a formal letter you do not write "hi".', 'You do not write "hi" in a formal letter.'],
      ['Неофициалният тон е подходящ между приятели.', 'An informal tone is appropriate between friends.', 'The informal tone is fine between friends.', 'An informal tone is suitable among friends.'],
      ['Това е стилистична грешка, не граматическа.', 'This is a stylistic mistake, not a grammatical one.', 'It is a stylistic error, not a grammatical one.', 'That is a stylistic error, not a grammatical one.'],
      ['Шегата не беше уместна.', 'The joke was not appropriate.', 'The joke was inappropriate.', 'The joke was out of place.'],
      ['Учтивостта не струва нищо.', 'Politeness costs nothing.', 'Courtesy costs nothing.'],
      ['Не ми харесва тонът ти.', 'I do not like your tone.', '=Тонът ти не ми харесва.'],
    ]),
    L('Fine distinctions', [
      ['синоним', 'synonym'],
      ['нюанс', 'nuance / shade', 'nuance', 'shade'],
      ['точен', 'exact / accurate / precise / punctual', 'exact', 'accurate', 'precise', 'punctual'],
      ['разграничавам', 'to distinguish / to differentiate', 'to distinguish', 'to differentiate', 'to tell apart'],
      ['смесвам', 'to mix up / to confuse / to mix', 'to mix up', 'to confuse', 'to mix'],
      ['двусмислен', 'ambiguous'],
    ], [
      ['Тези два глагола не са пълни синоними.', 'These two verbs are not complete synonyms.', 'These two verbs are not exact synonyms.', 'These two verbs are not perfect synonyms.'],
      ['Има фин нюанс в значението.', 'There is a subtle nuance in the meaning.', 'There is a fine nuance of meaning.', 'There is a subtle shade of meaning.'],
      ['Трябва ми по-точна дума.', 'I need a more precise word.', 'I need a more exact word.', 'I need a more accurate word.'],
      ['Децата трудно разграничават фантазията от реалността.', 'Children find it hard to distinguish fantasy from reality.', 'Children have trouble telling fantasy from reality.', 'It is hard for children to distinguish fantasy from reality.'],
      ['Често смесвам тези две думи.', 'I often mix up these two words.', 'I often confuse these two words.'],
      ['Изречението е двусмислено.', 'The sentence is ambiguous.'],
    ]),
    L('Sounding native', [
      ['акцент', 'accent'],
      ['владея', 'to master / to have a command of / to own', 'to master', 'to have a command of', 'to speak (a language)', 'to possess'],
      ['свободно', 'fluently / freely', 'fluently', 'freely'],
      ['естествено', 'naturally / of course', 'naturally', 'of course'],
      ['роден език', 'native language / mother tongue', 'native language', 'mother tongue', 'first language'],
      ['чужденец', 'foreigner'],
    ], [
      ['Почти нямаш акцент!', 'You have almost no accent!', 'You hardly have an accent!', 'You have hardly any accent!', '~Почти нямате акцент!'],
      ['Владее пет езика.', 'She speaks five languages.', 'He speaks five languages.', 'She has a command of five languages.', 'He has mastered five languages.'],
      ['Говори български съвсем свободно.', 'He speaks Bulgarian quite fluently.', 'She speaks Bulgarian completely fluently.', 'She speaks Bulgarian perfectly fluently.', 'He speaks Bulgarian fluently.', 'She speaks Bulgarian fluently.'],
      ['Звучи напълно естествено.', 'It sounds completely natural.', 'That sounds perfectly natural.', 'It sounds entirely natural.'],
      ['Родният ми език е английски, но сънувам на български.', 'My native language is English, but I dream in Bulgarian.', 'My mother tongue is English, but I dream in Bulgarian.', 'My first language is English, but I dream in Bulgarian.'],
      ['Никой не вярва, че съм чужденец.', 'Nobody believes that I am a foreigner.', 'No one believes I am a foreigner.', 'Nobody believes I am a foreigner.', '~Никой не вярва, че съм чужденка.'],
    ]),
  ], { title: 'Ти си бил българин!', lines: [
    ['Таксиметровият шофьор', 'Накъде, шефе?', 'Where to, boss?'],
    ['Ема', 'До Борисовата градина, ако обичате. Ама не през центъра, че там е задръстено.', 'To Borisova Garden, please. But not through the centre, it is jammed there.'],
    ['Шофьорът', 'Абе ти откъде знаеш? Да не си шофьор?', 'How do you know that? Are you a driver or something?'],
    ['Ема', 'Не, просто живея тук от десет години.', 'No, I just have lived here for ten years.'],
    ['Шофьорът', 'Десет години! Аз те взех за англичанка. Ама ти си била почти българка!', 'Ten years! I took you for an English woman. But you are practically Bulgarian!'],
    ['Ема', 'Англичанка съм. Но вече сънувам на български и се пазаря на пазара.', 'I am English. But I already dream in Bulgarian and haggle at the market.'],
    ['Шофьорът', 'Добре, тогава за теб цената е като за българка.', 'All right, then for you the price is the one for Bulgarians.'],
    ['Ема', 'Тоест по-скъпо? Мерси, шефе!', 'You mean more expensive? Thanks, boss!'],
  ], q: [['Where does Emma want to go?', ['Borisova Garden', 'The airport', 'The city centre']], ['How long has Emma lived in Sofia?', ['Ten years', 'One year', 'Twenty years']], ['What does the driver\'s "ти си била почти българка" show?', ['His surprise', 'His anger', 'That he heard it from others']]] }),
);
Object.assign(C.gloss, {
  'проверя': '(I) check (ще проверя)', 'нищо': 'nothing', 'случило': 'happened (се е случило)', 'закъснея': '(I) be late (ще закъснея)',
  'бихме': '(we) would', 'могли': 'could / been able', 'известна': 'certain / known', 'степен': 'degree / extent', 'вярно': 'true / right',
  'впечатлен': 'impressed', 'закъсняхме': '(we) were late', 'пука': "care (не ми пука = I don't care)", 'нещо': 'something / anything',
  'казах': '(I) said', 'шегуваш': '(you) joke (шегуваш се)', 'комплимент': 'compliment', 'сарказмът': 'the sarcasm',
  'превежда': 'translates (се превежда)', 'мача': 'the match', 'статията': 'the article', 'спорна': 'debatable / controversial',
  'хипотезата': 'the hypothesis', 'проверена': 'tested / checked', 'ясен': 'clear', 'анализът': 'the analysis', 'обхваща': '(it) covers',
  'последните': 'the last', 'предлагаме': '(we) propose', 'проблема': 'the problem', 'изводите': 'the conclusions', 'предварителни': 'preliminary',
  'цитатът': 'the quotation', 'предговора': 'the preface', 'книгата': 'the book', 'дословно': 'word for word / verbatim', 'душата': 'the soul',
  'народа': 'the people / the nation', 'източника': 'the source', 'библиографията': 'the bibliography', 'края': 'the end',
  'плагиатството': 'plagiarism', 'нарушение': 'violation / offence', 'вижте': 'see! / look!', 'бележката': 'the note',
  'линия': 'line (бележка под линия = footnote)', 'увода': 'the introduction', 'представям': '(I) present', 'заключението': 'the conclusion',
  'кратко': 'short', 'втория': 'the second', 'разглеждам': '(I) examine', 'методите': 'the methods', 'резюмето': 'the abstract',
  'надвишава': '(it) exceed (да надвишава)', 'двеста': 'two hundred', 'структурата': 'the structure', 'текста': 'the text', 'ясна': 'clear',
  'аргументирате': '(you) substantiate', 'пазара': 'the market', 'пазаря': '(I) haggle (се пазаря)', 'изпратихме': '(we) sent',
  'им': 'them / to them', 'условията': 'the terms / the conditions', 'устройват': '(they) suit', 'направиха': '(they) made', 'сделката': 'the deal',
  'сключена': 'concluded / closed', 'искаме': '(we) want', 'предварително': 'advance / in advance', 'плащане': 'payment', 'отговорът': 'the answer',
  'бъдете': 'be! (polite / plural)', 'учтиви': 'polite (pl.)', 'дори': 'even', 'съгласни': 'in agreement (pl.)', 'приемайте': 'take! / accept!',
  'добавихме': '(we) added', 'непредвидени': 'unforeseen', 'обстоятелства': 'circumstances', 'срокът': 'the deadline', 'изтича': '(it) expires',
  'страна': 'party / side / country', 'задължения': 'obligations', 'забавяне': 'delay', 'плаща': 'is paid (се плаща)', 'подписахме': '(we) signed',
  'изпълнихме': '(we) fulfilled / met', 'процесът': 'the trial', 'обвиняемият': 'the defendant', 'отрече': '(he, she) denied',
  'обвинението': 'the charge', 'измама': 'fraud', 'защитата': 'the defence', 'отлагане': 'postponement / adjournment',
  'съдебните': 'the court (adj.; съдебни заседатели = lay judges)', 'заседатели': 'lay judges / jurors', 'оттеглиха': 'withdrew (се оттеглиха)',
  'заведено': 'brought / filed', 'нито': 'not a / neither / nor', 'срещу': 'against', 'свидетелката': 'the witness (woman)', 'алибито': 'the alibi',
  'издържа': '(it) held up', 'пръстовите': 'the finger (пръстови отпечатъци = fingerprints)', 'отпечатъци': 'prints', 'ножа': 'the knife',
  'експертизата': 'the expert report', 'потвърди': '(it) confirmed', 'версията': 'the version', 'заподозреният': 'the suspect',
  'задържан': 'detained', 'прокуратурата': 'the prosecution', 'докаже': '(it) prove (да докаже)', 'съдът': 'the court', 'взе': '(he, she, it) took',
  'предвид': 'into account (вземам предвид)', 'смекчаващите': 'the mitigating', 'обжалваме': '(we) appeal', 'оправда': '(it) acquitted',
  'поради': 'because of / due to', 'липса': 'lack', 'осъдиха': '(they) sentenced', 'я': 'her', 'условно': 'suspended / conditionally',
  'действията': 'the actions', 'законни': 'legal / lawful', 'научният': 'the scientific', 'изисква': '(it) requires',
  'проверка': 'verification / check', 'измерихме': '(we) measured', 'температурата': 'the temperature', 'пробите': 'the samples',
  'изпратени': 'sent', 'лабораторията': 'the laboratory', 'контролната': 'the control (adj.)', 'група': 'group',
  'лекарството': 'the drug / the medicine', 'точността': 'the accuracy', 'измерването': 'the measurement', 'научно': 'scientifically',
  'теорията': 'the theory', 'еволюцията': 'evolution', 'постоянно': 'constantly', 'потвърждава': 'is confirmed (се потвърждава)',
  'потвърдиха': '(they) confirmed', 'подкрепено': 'supported / backed', 'никакво': 'no / any (n.)', 'резултати': 'results', 'широко': 'widely',
  'разпространена': 'widespread', 'вероятността': 'the probability', 'крушата': 'the pear', 'пада': '(it) falls', 'по-далеч': 'further',
  'дървото': 'the tree', 'бързата': 'the hasty / the quick', 'майстора': 'the master craftsman', 'която': 'which / that (f.)', 'мучи': '(it) moos',
  'дава': '(it) gives', 'народната': 'the folk', 'утрото': 'the morning', 'по-мъдро': 'wiser', 'поговорки': 'sayings', 'дъх': 'breath',
  'ръце': 'hands / arms', 'отървахме': '(we) escaped (се отървахме)', 'косъм': 'a hair', 'посрещнаха': '(they) welcomed', 'отворени': 'open (pl.)',
  'обятия': 'arms (embrace)', 'мокър': 'wet', 'писна': '(it) became too much (писна ми = I am fed up)', 'твоите': 'your', 'оплаквания': 'complaints',
  'засега': 'so far / for now', 'върви': '(it) goes', 'мед': 'honey', 'масло': 'butter / oil', 'червената': 'the red',
  'биеше': '(it) struck (биеше на очи = stood out)', 'мухата': 'the fly', 'слон': 'elephant', 'продавай': 'sell!', 'краставици': 'cucumbers',
  'краставичар': 'cucumber seller', 'седи': '(he, she) sits', 'там': 'there', 'ял': 'eaten', 'мирисал': 'smelt', 'знам': '(I) know',
  'кажа': '(I) say / tell (да ти кажа)', 'остави': 'leave! / let go!', 'ела': 'come!', 'чакаш': '(you) wait', 'кажи': 'say! / tell!',
  'хубаво': 'nice / good', 'разходиш': '(you) walk (да се разходиш)', 'обърка': 'went wrong (се обърка)', 'закъсняваме': '(we) are late',
  'жегата': 'the heat', 'мило': 'kind / sweet', 'твоя': 'your', 'срички': 'syllables', 'състои': 'consists (се състои от)', 'строфи': 'stanzas',
  'римата': 'the rhyme', 'проста': 'simple', 'красиво': 'beautiful / beautifully', 'ритъмът': 'the rhythm', 'народна': 'folk', 'поезията': 'poetry',
  'бързо': 'quickly', 'подариха': '(they) gave (as a gift)', 'любовна': 'love (adj.)', 'изразът': 'the expression', 'лъв': 'lion',
  'поетът': 'the poet', 'създава': '(he, she) creates', 'силни': 'strong / powerful', 'образи': 'images', 'приказката': 'the fairy tale',
  'животните': 'the animals', 'тоталитаризма': 'totalitarianism', 'важното': 'the important thing', 'подтекста': 'the subtext', 'звука': 'the sound',
  'своя': "its own / one's own", 'интонацията': 'the intonation', 'смисъла': 'the meaning', 'ударението': 'the stress', 'последната': 'the last',
  'сричка': 'syllable', 'стиха': 'the line / the verse', 'алитерацията': 'the alliteration', 'по-запомнящ': 'more memorable (по-запомнящ се)',
  'паметта': 'the memory', 'паметна': 'memorial', 'плоча': 'plaque / slab', 'годишнината': 'the anniversary', 'почитаме': '(we) honour',
  'загиналите': 'the fallen', 'имената': 'the names', 'бива': 'must (не бива да = must not)', 'потъват': '(they) sink', 'историческо': 'historic',
  'документите': 'the documents', 'пазят': 'are kept (се пазят)', 'държавния': 'the state (adj.)', 'писмата': 'the letters', 'безценно': 'priceless',
  'епохата': 'the era', 'комунистическият': 'the communist', 'падна': '(it) fell', 'хиляда': 'thousand', 'деветстотин': 'nine hundred',
  'осемдесет': 'eighty', 'девета': 'ninth', 'семейства': 'families', 'преживели': 'gone through / experienced', 'герои': 'heroes',
  'културното': 'the cultural', 'кажат': '(they) say (ще кажат)', 'потомците': 'the descendants', 'нас': 'us', 'оставя': '(he, she) leaves',
  'предаде': '(he, she) passed on', 'рецептите': 'the recipes', 'официално': 'formal', 'здрасти': 'hi', 'неофициалният': 'the informal',
  'подходящ': 'suitable / appropriate', 'приятели': 'friends', 'стилистична': 'stylistic', 'граматическа': 'grammatical', 'шегата': 'the joke',
  'уместна': 'appropriate', 'учтивостта': 'politeness', 'тонът': 'the tone', 'глагола': 'verbs (after a number)', 'пълни': 'complete / full',
  'синоними': 'synonyms', 'фин': 'fine / subtle', 'по-точна': 'more precise', 'разграничават': '(they) distinguish', 'фантазията': 'fantasy',
  'реалността': 'reality', 'двусмислено': 'ambiguous', 'нямаш': '(you) do not have', 'владее': '(he, she) speaks / has mastered',
  'родният': 'the native', 'сънувам': '(I) dream', 'вярва': '(he, she) believes',
});
})();
