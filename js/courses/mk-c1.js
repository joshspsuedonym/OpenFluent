// OpenFluent: Macedonian course, part 5 (CEFR C1). Adds units 41–50, each with three lessons, tips and a story.
// Same formats as mk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.mk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Leadership', 'Managing people, meetings and decisions', `
    <h3>Having it done: имам + participle</h3>
    <p>The <b>има</b> perfect is everyday in Macedonian business talk: <b>Го имаме разгледано предлогот.</b> = We have looked at the proposal. <b>Немам добиено одговор.</b> = I have not received a reply.</p>
    <h3>Let him, let them: нека</h3>
    <p><b>нека</b> + present = let: <b>Нека одлучи тимот.</b> = Let the team decide. <b>Нека ми јави.</b> = Have him call me.</p>
    <h3>Unless</h3>
    <p><b>освен ако</b> = unless: <b>Состанокот е во девет, освен ако не ве известиме.</b> The extra <b>не</b> is normal.</p>`, [
    L('Managing people', [
      ['персонал', 'staff / personnel', 'staff', 'personnel'],
      ['делегира', 'to delegate', 'delegate'],
      ['мотивира', 'to motivate', 'motivate'],
      ['авторитет', 'authority / standing', 'authority', 'standing'],
      ['повратна информација', 'feedback'],
      ['раководство', 'management / leadership', 'management', 'leadership'],
    ], [
      ['Персоналот не беше информиран за промените.', 'The staff were not informed about the changes.', 'The staff was not informed of the changes.'],
      ['Добриот менаџер знае да делегира.', 'A good manager knows how to delegate.', 'A good manager can delegate.'],
      ['Како да ги мотивирам луѓето без пари?', 'How do I motivate people without money?', 'How can I motivate people without money?'],
      ['Таа има природен авторитет.', 'She has natural authority.', 'She has a natural authority.'],
      ['Ни треба искрена повратна информација.', 'We need honest feedback.'],
      ['Раководството ја одобри стратегијата.', 'The management approved the strategy.', 'Management has approved the strategy.'],
    ]),
    L('Meetings', [
      ['дневен ред', 'agenda'],
      ['записник', 'minutes (of a meeting)', 'minutes', 'record'],
      ['предлог', 'proposal / suggestion', 'proposal', 'suggestion'],
      ['гласа', 'to vote', 'vote'],
      ['присуство', 'presence / attendance', 'presence', 'attendance'],
      ['седница', 'session / meeting (formal)', 'session', 'sitting', 'formal meeting'],
    ], [
      ['Што има на дневен ред?', 'What is on the agenda?'],
      ['Кој ќе води записник?', 'Who will take the minutes?', 'Who is taking the minutes?'],
      ['Предлогот беше прифатен едногласно.', 'The proposal was accepted unanimously.', 'The proposal was adopted unanimously.'],
      ['Ќе гласаме по кратка пауза.', 'We will vote after a short break.', 'We will vote after a brief break.'],
      ['Вашето присуство е задолжително.', 'Your attendance is compulsory.', 'Your presence is mandatory.', 'Your attendance is mandatory.'],
      ['Седницата е закажана за четврток.', 'The session is scheduled for Thursday.', 'The meeting is scheduled for Thursday.'],
    ]),
    L('Making decisions', [
      ['одлука', 'decision'],
      ['одлучи', 'to decide', 'decide', 'decided'],
      ['алтернатива', 'alternative'],
      ['последица', 'consequence'],
      ['неизвесност', 'uncertainty'],
      ['проценка', 'assessment / estimate', 'assessment', 'estimate', 'evaluation'],
    ], [
      ['Тоа беше најтешката одлука во мојата кариера.', 'It was the hardest decision of my career.', 'That was the most difficult decision in my career.'],
      ['Уште не сме одлучиле.', 'We have not decided yet.', 'We still have not decided.'],
      ['Немаме друга алтернатива.', 'We have no other alternative.', 'We have no alternative.'],
      ['Секоја одлука има последици.', 'Every decision has consequences.'],
      ['Неизвесноста е полоша од лошата вест.', 'Uncertainty is worse than bad news.', 'The uncertainty is worse than the bad news.'],
      ['Според нашата проценка, проектот ќе трае две години.', 'By our estimate, the project will take two years.', 'According to our assessment, the project will last two years.'],
    ]),
  ], { title: 'Тешка одлука', lines: [
    ['Директорка', 'Колеги, ја имате прочитано проценката. Мораме да одлучиме денес.', 'Colleagues, you have read the assessment. We must decide today.'],
    ['Зоран', 'Ако го затвориме погонот во Штип, ќе останат без работа шеесет луѓе.', 'If we close the plant in Shtip, sixty people will lose their jobs.'],
    ['Директорка', 'А ако не го затвориме, целата фирма е во опасност.', 'And if we do not close it, the whole company is in danger.'],
    ['Билјана', 'Дали размислувавме за алтернатива? На пример, скратено работно време.', 'Have we thought about an alternative? For example, shorter working hours.'],
    ['Зоран', 'Тоа би го намалило трошокот без отпуштања.', 'That would reduce the cost without layoffs.'],
    ['Директорка', 'Добро. Нека тимот подготви план до петок.', 'All right. Let the team prepare a plan by Friday.'],
    ['Билјана', 'А персоналот? Ќе ги известиме ли?', 'And the staff? Shall we inform them?'],
    ['Директорка', 'Да, веднаш. Неизвесноста е полоша од секоја вест.', 'Yes, at once. Uncertainty is worse than any news.'],
  ], q: [['What is the danger of keeping the plant open?', ['The whole company is at risk', 'The workers will strike', 'The city will close it']], ['What alternative does Biljana suggest?', ['Shorter working hours', 'Lower salaries', 'Selling the company']], ['When must the plan be ready?', ['By Friday', 'Today', 'Next month']]] }),

  U('Persuasion', 'Arguing a case, rhetoric and conceding a point', `
    <h3>Admittedly, nevertheless</h3>
    <p><b>додуша</b> (admittedly) and <b>сепак</b> (nevertheless) let you give ground and keep your position: <b>Додуша, е скапо. Сепак, вреди.</b></p>
    <h3>Not that… but</h3>
    <p><b>Не дека…, туку…</b> = It is not that…, but…: <b>Не дека не сакам, туку немам време.</b></p>
    <h3>Rhetorical questions</h3>
    <p><b>Зарем</b> introduces a question that expects “no”: <b>Зарем мислите дека луѓето не гледаат?</b> = Do you really think people do not see?</p>`, [
    L('Making a case', [
      ['убеди', 'to persuade / to convince', 'to persuade', 'to convince', 'persuade', 'convince'],
      ['убедлив', 'convincing / persuasive', 'convincing', 'persuasive'],
      ['поткрепи', 'to back up / to support (with evidence)', 'to back up', 'to support', 'to substantiate'],
      ['нагласи', 'to emphasise / to stress', 'to emphasise', 'to emphasize', 'to stress'],
      ['неоспорен', 'indisputable / undeniable', 'indisputable', 'undeniable', 'unquestionable'],
      ['побие', 'to refute / to rebut', 'to refute', 'to rebut', 'to disprove'],
    ], [
      ['Не успеа да ме убеди.', 'He did not manage to convince me.', 'She failed to persuade me.', 'He failed to convince me.'],
      ['Нејзиниот говор беше многу убедлив.', 'Her speech was very convincing.', 'Her speech was very persuasive.'],
      ['Тврдењето мора да се поткрепи со факти.', 'The claim must be backed up with facts.', 'The claim must be supported by facts.'],
      ['Сакам да нагласам една работа.', 'I want to stress one thing.', 'I would like to emphasise one thing.', 'Let me stress one thing.'],
      ['Неговиот придонес е неоспорен.', 'His contribution is undeniable.', 'His contribution is indisputable.'],
      ['Адвокатот ги побиваше сите докази.', 'The lawyer kept refuting all the evidence.', 'The lawyer refuted all the evidence.', 'The lawyer rebutted every piece of evidence.'],
    ]),
    L('Rhetoric', [
      ['реторика', 'rhetoric'],
      ['говорник', 'speaker / orator', 'speaker', 'orator'],
      ['манипулира', 'to manipulate', 'manipulate'],
      ['изјава', 'statement / declaration', 'statement', 'declaration'],
      ['ветување', 'promise / pledge', 'promise', 'pledge'],
      ['демагогија', 'demagoguery / populist talk', 'demagoguery', 'demagogy', 'populism'],
    ], [
      ['Реториката му е силна, но содржината слаба.', 'His rhetoric is strong, but the content is weak.', 'His rhetoric is strong but the substance is weak.'],
      ['Таа е одличен говорник.', 'She is an excellent speaker.', 'She is a great speaker.'],
      ['Политичарите често манипулираат со бројките.', 'Politicians often manipulate the numbers.', 'Politicians often manipulate figures.'],
      ['Министерот даде изјава за медиумите.', 'The minister gave a statement to the media.', 'The minister made a statement to the press.'],
      ['Изборните ветувања ретко се исполнуваат.', 'Election promises are rarely kept.', 'Campaign promises are rarely fulfilled.'],
      ['Тоа е чиста демагогија.', 'That is pure demagoguery.', 'That is pure populism.', 'That is pure demagogy.'],
    ]),
    L('Conceding', [
      ['признае', 'to admit / to acknowledge', 'to admit', 'to acknowledge', 'admit', 'to confess'],
      ['отстапи', 'to give way / to concede / to yield', 'to give way', 'to concede', 'to yield', 'to back down'],
      ['делумно', 'partly / partially', 'partly', 'partially', 'in part'],
      ['иако', 'although / though', 'although', 'though', 'even though'],
      ['сепак', 'nevertheless / still / after all', 'nevertheless', 'still', 'after all', 'however'],
      ['додуша', 'admittedly / it is true that', 'admittedly', 'granted', 'to be sure'],
    ], [
      ['Морам да признаам дека бевте во право.', 'I must admit that you were right.', 'I have to admit you were right.'],
      ['Ниту една страна не сакаше да отстапи.', 'Neither side wanted to back down.', 'Neither side was willing to give way.'],
      ['Делумно се согласувам со вас.', 'I partly agree with you.', 'I agree with you in part.'],
      ['Иако беше уморна, продолжи да работи.', 'Although she was tired, she kept working.', 'Though she was tired, she went on working.'],
      ['Сепак, мислам дека грешите.', 'Nevertheless, I think you are wrong.', 'Still, I think you are mistaken.', 'All the same, I think you are wrong.'],
      ['Додуша, планот има слабости, но е најдобриот што го имаме.', 'Admittedly, the plan has weaknesses, but it is the best we have.', 'Granted, the plan has flaws, but it is the best one we have.'],
    ]),
  ], { title: 'Предизборно соочување', lines: [
    ['Водителка', 'Господине Стојанов, вие ветувате нови илјада работни места. Како?', 'Mr Stojanov, you are promising a thousand new jobs. How?'],
    ['Стојанов', 'Со странски инвестиции. Веќе разговараме со три компании.', 'Through foreign investment. We are already talking to three companies.'],
    ['Петковска', 'Зарем мислите дека граѓаните не се сеќаваат на минатите ветувања?', 'Do you really think citizens do not remember past promises?'],
    ['Стојанов', 'Додуша, не сѐ беше остварено. Сепак, невработеноста падна.', 'Admittedly, not everything was achieved. Nevertheless, unemployment fell.'],
    ['Петковска', 'Падна затоа што луѓето се иселија, а не поради вас.', 'It fell because people emigrated, not because of you.'],
    ['Стојанов', 'Тоа е демагогија. Бројките се неоспорни.', 'That is demagoguery. The numbers are indisputable.'],
    ['Водителка', 'Госпоѓо Петковска, имате ли доказ за вашето тврдење?', 'Mrs Petkovska, do you have proof for your claim?'],
    ['Петковска', 'Имам. Пописот покажа дека имаме двесте илјади жители помалку.', 'I do. The census showed that we have two hundred thousand fewer residents.'],
  ], q: [['What does Stojanov promise?', ['A thousand new jobs', 'Lower taxes', 'A new hospital']], ['Why does Petkovska say unemployment fell?', ['Because people emigrated', 'Because of foreign investment', 'Because of new laws']], ['What does she use as proof?', ['The census', 'A newspaper article', 'A survey']]] }),

  U('Law and the state', 'Bureaucracy, regulations and official language', `
    <h3>Official style</h3>
    <p>Officialese loves nouns: <b>вршење на увид</b> (carrying out an inspection) instead of <b>да се провери</b>. Recognise it, but write simply when you can.</p>
    <h3>In accordance with</h3>
    <p><b>согласно</b> + noun (or <b>со</b>) = in accordance with: <b>согласно законот</b>, <b>согласно со член 5</b>. <b>врз основа на</b> = on the basis of.</p>
    <h3>Deadlines</h3>
    <p><b>во рок од</b> = within: <b>во рок од осум дена</b>. <b>најдоцна до</b> = at the latest by.</p>`, [
    L('Bureaucracy', [
      ['документ', 'document'],
      ['барање', 'application / request', 'application', 'request', 'demand'],
      ['шалтер', 'counter / window (in an office)', 'counter', 'window', 'desk'],
      ['печат', 'stamp / seal / the press', 'stamp', 'seal', 'the press'],
      ['уверение', 'certificate', 'official certificate'],
      ['администрација', 'administration'],
    ], [
      ['Кои документи ми се потребни за пасош?', 'Which documents do I need for a passport?', 'What documents do I need for a passport?'],
      ['Барањето се поднесува лично.', 'The application must be submitted in person.', 'The application is submitted in person.'],
      ['Одете на шалтерот број три.', 'Go to counter number three.', 'Go to window number three.'],
      ['Без печат документот не важи.', 'Without a stamp the document is not valid.', 'The document is not valid without a stamp.'],
      ['Ми треба уверение за државјанство.', 'I need a certificate of citizenship.', 'I need a citizenship certificate.'],
      ['Администрацијата е бавна и комплицирана.', 'The administration is slow and complicated.', 'The bureaucracy is slow and complicated.'],
    ]),
    L('Rules and regulations', [
      ['пропис', 'regulation'],
      ['уредба', 'decree / ordinance', 'decree', 'ordinance', 'regulation (by decree)'],
      ['одредба', 'provision / clause', 'provision', 'clause'],
      ['надлежен', 'competent / responsible (authority)', 'competent', 'responsible', 'in charge'],
      ['исклучок', 'exception'],
      ['задолжителен', 'mandatory / compulsory / obligatory', 'mandatory', 'compulsory', 'obligatory'],
    ], [
      ['Новите прописи стапуваат во сила од први јули.', 'The new regulations come into force on the first of July.', 'The new regulations take effect on July the first.'],
      ['Владата донесе уредба за цените на лебот.', 'The government issued a decree on bread prices.', 'The government passed a decree on the price of bread.'],
      ['Оваа одредба е спротивна на Уставот.', 'This provision is contrary to the Constitution.', 'This provision is unconstitutional.'],
      ['Обратете се до надлежниот орган.', 'Contact the competent authority.', 'Apply to the responsible authority.', 'Contact the relevant authority.'],
      ['Нема исклучоци од ова правило.', 'There are no exceptions to this rule.'],
      ['Носењето маска е задолжително.', 'Wearing a mask is compulsory.', 'Wearing a mask is mandatory.'],
    ]),
    L('Official language', [
      ['согласно', 'in accordance with / pursuant to', 'in accordance with', 'pursuant to', 'according to'],
      ['подносител', 'applicant / submitter', 'applicant', 'submitter', 'filer'],
      ['наведен', 'stated / listed / aforementioned', 'stated', 'listed', 'aforementioned', 'specified'],
      ['рок', 'deadline / time limit', 'deadline', 'time limit', 'term'],
      ['потпис', 'signature'],
      ['заверен', 'certified / notarised', 'certified', 'notarised', 'notarized', 'authenticated'],
    ], [
      ['Согласно законот, имате право на жалба.', 'In accordance with the law, you have the right to appeal.', 'Under the law, you have the right to appeal.'],
      ['Подносителот на барањето мора да биде полнолетен.', 'The applicant must be of age.', 'The applicant must be an adult.'],
      ['Наведените податоци не се точни.', 'The stated information is not correct.', 'The data given are not correct.', 'The information provided is incorrect.'],
      ['Рокот за пријавување е осум дена.', 'The deadline for applying is eight days.', 'The application deadline is eight days.'],
      ['Ве молиме ставете потпис тука.', 'Please sign here.', 'Please put your signature here.'],
      ['Преводот мора да биде заверен кај нотар.', 'The translation must be certified by a notary.', 'The translation must be notarised.'],
    ]),
  ], { title: 'На шалтер', lines: [
    ['Службеничка', 'Следниот! Повелете.', 'Next! Go ahead.'],
    ['Мартин', 'Дојдов за уверение за државјанство.', 'I have come for a citizenship certificate.'],
    ['Службеничка', 'Имате ли поднесено барање?', 'Have you submitted an application?'],
    ['Мартин', 'Не. Каде се поднесува?', 'No. Where is it submitted?'],
    ['Службеничка', 'На шалтерот број пет. Потребна ви е и лична карта и доказ за платена такса.', 'At counter number five. You also need an identity card and proof of the fee paid.'],
    ['Мартин', 'А таксата каде се плаќа?', 'And where is the fee paid?'],
    ['Службеничка', 'Во банка или на пошта. Потоа се враќате тука.', 'At a bank or the post office. Then you come back here.'],
    ['Мартин', 'Значи, три шалтери за едно уверение?', 'So, three counters for one certificate?'],
  ], q: [['What does Martin need?', ['A citizenship certificate', 'A passport', 'A driving licence']], ['Where is the fee paid?', ['At a bank or the post office', 'At counter five', 'Online']], ['How does Martin feel?', ['Frustrated by the bureaucracy', 'Happy with the service', 'Confused about his citizenship']]] }),

  U('The mind', 'Psychology, emotions and behaviour', `
    <h3>Feelings with ми е</h3>
    <p>Many feelings are impersonal: <b>Ми е срам.</b> (I am ashamed.) <b>Ми е мака.</b> (I feel sick, it is hard for me.) <b>Ми е криво.</b> (I am upset.) <b>Ми недостига.</b> (I miss it.)</p>
    <h3>As if</h3>
    <p><b>како да</b> = as if: <b>Се однесува како ништо да не се случило.</b> = He behaves as if nothing had happened.</p>
    <h3>Nouns in -ост</h3>
    <p>Abstract nouns in <b>-ост</b> are feminine: <b>анксиозноста, гордоста, зависта</b>. Their plural adds <b>-и</b>: <b>слабости</b>.</p>`, [
    L('Emotions', [
      ['чувство', 'feeling / sense', 'feeling', 'sense', 'emotion'],
      ['анксиозност', 'anxiety'],
      ['срам', 'shame / embarrassment', 'shame', 'embarrassment'],
      ['гордост', 'pride'],
      ['завист', 'envy / jealousy', 'envy', 'jealousy'],
      ['носталгија', 'nostalgia / homesickness', 'nostalgia', 'homesickness'],
    ], [
      ['Имам чувство дека некој нѐ следи.', 'I have a feeling someone is following us.', 'I have the feeling that someone is following us.'],
      ['Анксиозноста е честа кај младите.', 'Anxiety is common among young people.', 'Anxiety is common in young people.'],
      ['Ми е срам што заборавив.', 'I am ashamed that I forgot.', 'I am embarrassed that I forgot.'],
      ['Со гордост ја гледаше ќерката на сцената.', 'He watched his daughter on stage with pride.', 'She watched her daughter on stage proudly.', 'He proudly watched his daughter on stage.'],
      ['Зависта е лош советник.', 'Envy is a bad counsellor.', 'Envy is a bad adviser.'],
      ['Ме фаќа носталгија по детството.', 'I feel nostalgic for my childhood.', 'I get nostalgic about my childhood.'],
    ]),
    L('Thinking', [
      ['свест', 'consciousness / awareness', 'consciousness', 'awareness'],
      ['потсвест', 'subconscious', 'the subconscious'],
      ['сеќавање', 'memory / recollection', 'memory', 'recollection', 'remembrance'],
      ['заклучок', 'conclusion'],
      ['претпоставка', 'assumption / supposition', 'assumption', 'supposition', 'guess'],
      ['предрасуда', 'prejudice'],
    ], [
      ['По несреќата долго беше без свест.', 'After the accident he was unconscious for a long time.', 'After the accident she was unconscious for a long time.'],
      ['Стравот доаѓа од потсвеста.', 'The fear comes from the subconscious.', 'Fear comes from the subconscious.'],
      ['Имам убави сеќавања од тоа лето.', 'I have nice memories of that summer.', 'I have fond memories of that summer.'],
      ['Не носете заклучоци пребрзо.', 'Do not jump to conclusions.', 'Do not draw conclusions too quickly.'],
      ['Тоа е само претпоставка, не факт.', 'That is only an assumption, not a fact.', 'It is just an assumption, not a fact.'],
      ['Сите имаме некакви предрасуди.', 'We all have some prejudices.', 'Everyone has some kind of prejudice.'],
    ]),
    L('Behaviour', [
      ['однесување', 'behaviour', 'behavior', 'conduct'],
      ['реагира', 'to react / to respond', 'to react', 'to respond', 'react'],
      ['самодоверба', 'self-confidence', 'confidence', 'self-esteem'],
      ['срамежлив', 'shy'],
      ['импулсивен', 'impulsive'],
      ['избегнува', 'to avoid', 'avoid'],
    ], [
      ['Неговото однесување е неприфатливо.', 'His behaviour is unacceptable.'],
      ['Како реагираше кога ја слушна веста?', 'How did you react when you heard the news?', 'How did he react when he heard the news?', 'How did she react when she heard the news?'],
      ['На детето му недостига самодоверба.', 'The child lacks self-confidence.', 'The child is lacking in confidence.'],
      ['Како дете бев многу срамежлив.', 'As a child I was very shy.', '~Како дете бев многу срамежлива.'],
      ['Тој е импулсивен и често се кае.', 'He is impulsive and often regrets things.', 'He is impulsive and often has regrets.'],
      ['Таа го избегнува секој конфликт.', 'She avoids every conflict.', 'She avoids any conflict.'],
    ]),
  ], { title: 'Кај психологот', lines: [
    ['Психолог', 'Како се чувствувате оваа недела?', 'How have you been feeling this week?'],
    ['Невена', 'Подобро. Но анксиозноста се враќа секоја вечер.', 'Better. But the anxiety comes back every evening.'],
    ['Психолог', 'Што мислите, од каде доаѓа?', 'Where do you think it comes from?'],
    ['Невена', 'Не знам. Имам чувство дека постојано грешам.', 'I do not know. I have a feeling that I keep making mistakes.'],
    ['Психолог', 'Дали некој ви кажал дека грешите, или тоа е ваша претпоставка?', 'Has anyone told you that you are making mistakes, or is that your assumption?'],
    ['Невена', 'Никој. Всушност, шефот ме пофали минатата недела.', 'Nobody. In fact, my boss praised me last week.'],
    ['Психолог', 'Тогаш можеби проблемот не е во работата, туку во самодовербата.', 'Then perhaps the problem is not the work but your self-confidence.'],
    ['Невена', 'Можеби. Како да ја зголемам?', 'Maybe. How can I build it up?'],
  ], q: [["When does Nevena's anxiety return?", ['Every evening', 'Every morning', 'At weekends']], ['What did her boss do last week?', ['Praised her', 'Criticised her', 'Fired her']], ['What does the psychologist think the problem is?', ['Self-confidence', 'Her job', 'Lack of sleep']]] }),

  U('The wider world', 'Globalisation, geopolitics and international relations', `
    <h3>Adjectives from countries</h3>
    <p><b>-ски</b> makes adjectives: <b>Европа → европски</b>, <b>Америка → американски</b>, <b>Балкан → балкански</b>. Like all adjectives they agree: <b>Европската Унија</b>.</p>
    <h3>Both… and, neither… nor</h3>
    <p><b>и… и</b> = both… and: <b>и економски и политички</b>. <b>ниту… ниту</b> = neither… nor: <b>ниту војна ниту мир</b>.</p>
    <h3>Through talks</h3>
    <p><b>по пат на</b> = by means of: <b>по пат на преговори</b>. <b>во рамките на</b> = within the framework of.</p>`, [
    L('Globalisation', [
      ['глобализација', 'globalisation', 'globalization'],
      ['мултинационален', 'multinational'],
      ['влијание', 'influence / impact', 'influence', 'impact'],
      ['трговија', 'trade / commerce', 'trade', 'commerce'],
      ['меѓународен', 'international'],
      ['зависност', 'dependence / addiction', 'dependence', 'dependency', 'addiction'],
    ], [
      ['Глобализацијата ги донесе и предностите и проблемите.', 'Globalisation brought both advantages and problems.', 'Globalisation has brought both benefits and problems.'],
      ['Мултинационалните компании плаќаат малку данок.', 'Multinational companies pay little tax.', 'Multinationals pay little tax.'],
      ['Културното влијание на Америка е огромно.', "America's cultural influence is enormous.", 'The cultural influence of America is huge.'],
      ['Трговијата со соседите расте.', 'Trade with the neighbours is growing.', 'Trade with neighbouring countries is growing.'],
      ['Ова е меѓународен проблем.', 'This is an international problem.', 'It is an international problem.'],
      ['Зависноста од увоз е опасна.', 'Dependence on imports is dangerous.', 'Dependency on imports is dangerous.'],
    ]),
    L('International relations', [
      ['дипломатија', 'diplomacy'],
      ['амбасада', 'embassy'],
      ['сојуз', 'alliance / union', 'alliance', 'union'],
      ['санкции', 'sanctions'],
      ['преговори', 'negotiations / talks', 'negotiations', 'talks'],
      ['суверенитет', 'sovereignty'],
    ], [
      ['Проблемот мора да се реши со дипломатија.', 'The problem must be solved through diplomacy.', 'The problem has to be solved by diplomacy.'],
      ['Визата се добива во амбасадата.', 'You get the visa at the embassy.', 'The visa is issued at the embassy.'],
      ['Македонија стана членка на воениот сојуз во 2020 година.', 'Macedonia became a member of the military alliance in 2020.', 'Macedonia joined the military alliance in 2020.'],
      ['Санкциите ја погодија економијата.', 'The sanctions hit the economy.', 'The sanctions damaged the economy.'],
      ['Преговорите траат веќе десет години.', 'The negotiations have been going on for ten years.', 'The talks have lasted ten years already.'],
      ['Секоја држава го брани својот суверенитет.', 'Every state defends its sovereignty.', 'Each state defends its own sovereignty.'],
    ]),
    L('Development', [
      ['развој', 'development', 'growth'],
      ['инфраструктура', 'infrastructure'],
      ['корупција', 'corruption'],
      ['реформа', 'reform'],
      ['стандард', 'standard / standard of living', 'standard', 'standard of living', 'living standard'],
      ['напредок', 'progress / advance', 'progress', 'advance', 'advancement'],
    ], [
      ['Регионот има потреба од економски развој.', 'The region needs economic development.'],
      ['Инфраструктурата во селата е лоша.', 'The infrastructure in the villages is poor.', 'Village infrastructure is bad.'],
      ['Корупцијата е најголемата пречка за развој.', 'Corruption is the biggest obstacle to development.', 'Corruption is the greatest obstacle to development.'],
      ['Реформата на судството е неопходна.', 'Reform of the judiciary is necessary.', 'Judicial reform is essential.'],
      ['Животниот стандард полека се подобрува.', 'The standard of living is slowly improving.', 'Living standards are slowly improving.'],
      ['Направивме голем напредок за кратко време.', 'We made great progress in a short time.', 'We have made a lot of progress in a short time.'],
    ]),
  ], { title: 'Во амбасадата', lines: [
    ['Амбасадор', 'Добредојдовте. Темата денес е соработката во регионот.', "Welcome. Today's topic is cooperation in the region."],
    ['Новинар', 'Кој е најголемиот проблем на Балканот денес?', 'What is the biggest problem in the Balkans today?'],
    ['Амбасадор', 'Иселувањето. Младите заминуваат, а со нив и иднината.', 'Emigration. Young people leave, and with them the future.'],
    ['Новинар', 'А корупцијата?', 'And corruption?'],
    ['Амбасадор', 'И тоа. Без реформи нема ни инвестиции ни развој.', 'That too. Without reforms there is neither investment nor development.'],
    ['Новинар', 'Што може да направи меѓународната заедница?', 'What can the international community do?'],
    ['Амбасадор', 'Да помогне, но не и да одлучува наместо граѓаните.', 'Help, but not decide instead of the citizens.'],
    ['Новинар', 'Значи, решението е тука, а не во Брисел?', 'So the solution is here, not in Brussels?'],
  ], q: [['What does the ambassador see as the biggest problem?', ['Emigration', 'War', 'Pollution']], ['What is needed for investment and development?', ['Reforms', 'More embassies', 'Lower taxes']], ['What should the international community not do?', ['Decide instead of the citizens', 'Help the region', 'Send investors']]] }),
);

C.units.push(
  U('Technology and ethics', 'Artificial intelligence, privacy and responsibility', `
    <h3>Without being asked</h3>
    <p><b>без да</b> + verb = without doing: <b>Ги користат податоците без да прашаат.</b> = They use the data without asking.</p>
    <h3>So that</h3>
    <p><b>за да</b> = so that, in order to: <b>Ја шифрираме пораката за да не ја прочита никој.</b></p>
    <h3>Who answers for it?</h3>
    <p><b>одговара за</b> = to be responsible for: <b>Кој одговара за грешката на машината?</b> The same verb means “to answer” and “to suit”: <b>Ми одговара во пет.</b> = Five suits me.</p>`, [
    L('Artificial intelligence', [
      ['вештачка интелигенција', 'artificial intelligence', 'AI'],
      ['алгоритам', 'algorithm'],
      ['автоматизација', 'automation'],
      ['робот', 'robot'],
      ['податоци', 'data'],
      ['контрола', 'control / check', 'control', 'check', 'inspection'],
    ], [
      ['Вештачката интелигенција го менува начинот на кој работиме.', 'Artificial intelligence is changing the way we work.', 'AI is changing the way we work.'],
      ['Алгоритмот одлучува што ќе видиш.', 'The algorithm decides what you will see.', 'The algorithm decides what you see.'],
      ['Автоматизацијата ќе замени многу работни места.', 'Automation will replace many jobs.'],
      ['Роботите веќе работат во фабриките.', 'Robots already work in factories.', 'Robots are already working in the factories.'],
      ['Компаниите собираат огромни количини податоци.', 'Companies collect huge amounts of data.', 'Companies gather enormous amounts of data.'],
      ['Кој ќе ја има контролата?', 'Who will have control?', 'Who will be in control?'],
    ]),
    L('Privacy', [
      ['приватност', 'privacy'],
      ['надзор', 'surveillance / supervision', 'surveillance', 'supervision', 'monitoring'],
      ['личен', 'personal / private', 'personal', 'private'],
      ['согласност', 'consent / agreement', 'consent', 'agreement'],
      ['злоупотреба', 'abuse / misuse', 'abuse', 'misuse'],
      ['хакер', 'hacker'],
    ], [
      ['Приватноста е основно човеково право.', 'Privacy is a basic human right.', 'Privacy is a fundamental human right.'],
      ['Камерите на улиците значат постојан надзор.', 'Cameras in the streets mean constant surveillance.', 'Street cameras mean constant surveillance.'],
      ['Не ги споделувајте личните податоци.', 'Do not share your personal data.', 'Do not share personal information.'],
      ['Без ваша согласност не смееме да ги користиме.', 'We may not use them without your consent.', 'We are not allowed to use them without your consent.'],
      ['Ова е јасна злоупотреба на моќта.', 'This is a clear abuse of power.', 'This is a clear misuse of power.'],
      ['Хакерите влегле во системот на министерството.', "Hackers broke into the ministry's system.", "Hackers reportedly got into the ministry's system."],
    ]),
    L('Responsibility', [
      ['етика', 'ethics'],
      ['морален', 'moral'],
      ['одговара', 'to answer / to be responsible / to suit', 'to answer', 'to be responsible', 'to suit'],
      ['регулира', 'to regulate', 'regulate'],
      ['транспарентност', 'transparency'],
      ['пристрасен', 'biased / partial', 'biased', 'partial', 'prejudiced'],
    ], [
      ['Технологијата оди побрзо од етиката.', 'Technology moves faster than ethics.', 'Technology is moving faster than ethics.'],
      ['Ова е пред сѐ морално прашање.', 'This is above all a moral question.', 'This is first of all a moral issue.'],
      ['Кој одговара ако автономниот автомобил згреши?', 'Who is responsible if the self-driving car makes a mistake?', 'Who answers for it if a self-driving car makes a mistake?'],
      ['Државата мора да ја регулира оваа област.', 'The state must regulate this area.', 'The state has to regulate this field.'],
      ['Бараме целосна транспарентност.', 'We demand full transparency.', 'We are asking for complete transparency.'],
      ['Алгоритмите можат да бидат пристрасни.', 'Algorithms can be biased.'],
    ]),
  ], { title: 'Апликацијата', lines: [
    ['Теодора', 'Читаше ли за новата апликација што погодува кој ќе добие кредит?', 'Did you read about the new app that guesses who will get a loan?'],
    ['Александар', 'Да. Наводно, алгоритмот ги одбивал луѓето од одредени населби.', 'Yes. Apparently the algorithm was rejecting people from certain neighbourhoods.'],
    ['Теодора', 'Значи е пристрасен. Кој одговара за тоа?', 'So it is biased. Who is responsible for that?'],
    ['Александар', 'Фирмата вели дека машината сама учи, без човечка контрола.', 'The company says the machine learns by itself, without human control.'],
    ['Теодора', 'Тоа е изговор. Некој ги избрал податоците.', 'That is an excuse. Somebody chose the data.'],
    ['Александар', 'Точно. А и користеле лични податоци без согласност.', 'Exactly. And they also used personal data without consent.'],
    ['Теодора', 'Државата мора да ја регулира вештачката интелигенција.', 'The state must regulate artificial intelligence.'],
    ['Александар', 'Се согласувам, но законите секогаш доцнат зад технологијата.', 'I agree, but the laws always lag behind technology.'],
  ], q: [['What does the app decide?', ['Who gets a loan', 'Who gets a job', 'Who can rent a flat']], ['Why is it called biased?', ['It rejected people from certain neighbourhoods', 'It was too slow', 'It approved everyone']], ['What else did the company do wrong?', ['Used personal data without consent', 'Sold the app abroad', 'Fired its staff']]] }),

  U('Language and literature', 'Style, idioms and the classics', `
    <h3>The storyteller’s past</h3>
    <p>Folk tales and many novels use the л-form for events nobody witnessed: <b>Си бил еднаш еден цар…</b> = Once upon a time there was a king…</p>
    <h3>Standard and dialect</h3>
    <p>Standard Macedonian is based on the western dialects around Prilep, Bitola and Kičevo. Eastern and northern dialects differ in stress and in words: <b>сега</b> is often <b>сеа</b> in speech.</p>
    <h3>Literally and figuratively</h3>
    <p><b>буквално</b> = literally, <b>преносно</b> = figuratively. <b>Му падна мрак на очи</b> literally “darkness fell on his eyes” means he lost his temper.</p>`, [
    L('Style', [
      ['реченица', 'sentence'],
      ['пасус', 'paragraph'],
      ['наратор', 'narrator'],
      ['дијалект', 'dialect'],
      ['книжевен', 'literary'],
      ['изразување', 'expression / way of expressing', 'expression', 'self-expression', 'way of expressing'],
    ], [
      ['Неговите реченици се долги и сложени.', 'His sentences are long and complex.', 'His sentences are long and complicated.'],
      ['Прочитај го првиот пасус гласно.', 'Read the first paragraph aloud.', 'Read the first paragraph out loud.'],
      ['Нараторот не секогаш ја кажува вистината.', 'The narrator does not always tell the truth.'],
      ['Баба ми зборува на струшки дијалект.', 'My grandmother speaks the Struga dialect.', 'My grandma speaks in the Struga dialect.'],
      ['Ова е книжевен јазик, не секојдневен.', 'This is literary language, not everyday language.', 'This is literary language, not everyday speech.'],
      ['Неговото изразување е јасно и прецизно.', 'His way of expressing himself is clear and precise.', 'His expression is clear and precise.'],
    ]),
    L('Idioms', [
      ['идиом', 'idiom'],
      ['преносно', 'figuratively / metaphorically', 'figuratively', 'metaphorically'],
      ['буквално', 'literally'],
      ['поговорка', 'saying / proverb', 'saying', 'proverb'],
      ['израз', 'expression / phrase / term', 'expression', 'phrase', 'term'],
      ['фраза', 'phrase / cliché', 'phrase', 'cliché'],
    ], [
      ['Идиомите тешко се преведуваат.', 'Idioms are hard to translate.', 'Idioms are difficult to translate.'],
      ['Тоа е речено преносно, не сфаќај го буквално.', 'That is meant figuratively, do not take it literally.', 'It was said figuratively, do not take it literally.'],
      ['Баба ми има поговорка за сѐ.', 'My grandmother has a saying for everything.', 'My grandma has a proverb for everything.'],
      ['Овој израз го користат само постарите.', 'Only older people use this expression.', 'This expression is used only by older people.'],
      ['Неговиот говор беше полн со празни фрази.', 'His speech was full of empty phrases.', 'His speech was full of clichés.'],
    ]),
    L('The classics', [
      ['класик', 'classic (a work or a writer)', 'classic'],
      ['јунак', 'hero'],
      ['лик', 'character (in a story) / face', 'character', 'figure', 'face'],
      ['епоха', 'era / epoch', 'era', 'epoch', 'age'],
      ['преведе', 'to translate', 'translate', 'translated'],
      ['препрочита', 'to reread', 'reread', 'to read again'],
    ], [
      ['„Бели мугри“ од Рацин е класик на македонската поезија.', 'The collection “White Dawns” by Racin is a classic of Macedonian poetry.', "Racin's “White Dawns” is a classic of Macedonian poetry.", 'White Dawns by Racin is a classic of Macedonian poetry.'],
      ['Крале Марко е јунак од народните песни.', 'Krale Marko is a hero of folk songs.', 'Prince Marko is a hero from folk songs.'],
      ['Главниот лик е еден стар учител.', 'The main character is an old teacher.'],
      ['Романот ја опишува целата епоха.', 'The novel describes the whole era.', 'The novel depicts an entire era.'],
      ['Книгата е преведена на дваесет јазици.', 'The book has been translated into twenty languages.', 'The book is translated into twenty languages.'],
      ['Секое лето ја препрочитувам истата книга.', 'Every summer I reread the same book.', 'I reread the same book every summer.'],
    ]),
  ], { title: 'Час по литература', lines: [
    ['Професорка', 'Денес зборуваме за „Пиреј“ од Петре М. Андреевски. Кој е главниот лик?', 'Today we are talking about “Couch Grass” by Petre M. Andreevski. Who is the main character?'],
    ['Петар', 'Јон, еден селанец што се враќа од војна.', 'Jon, a peasant who comes back from the war.'],
    ['Професорка', 'Добро. А зошто насловот е „Пиреј“?', 'Good. And why is the title “Couch Grass”?'],
    ['Ана', 'Пирејот е трева што не може да се искорне. Тоа е преносно, за народот.', 'Couch grass is a weed that cannot be pulled out. It is figurative, about the people.'],
    ['Професорка', 'Одлично. А јазикот?', 'Excellent. And the language?'],
    ['Петар', 'Има многу дијалектни зборови. Некои морав да ги барам во речник.', 'There are many dialect words. I had to look some of them up in a dictionary.'],
    ['Професорка', 'Тоа е дел од убавината. Авторот го пишува јазикот како што се зборува.', 'That is part of its beauty. The author writes the language as it is spoken.'],
    ['Ана', 'Мислам дека ќе го препрочитам по испитот.', 'I think I will reread it after the exam.'],
  ], q: [['Who is the main character?', ['Jon, a peasant back from the war', 'A young teacher', 'A king']], ['What does the title stand for?', ['The people, who cannot be uprooted', 'The village fields', 'The war']], ['What was hard about the language?', ['The dialect words', 'The long sentences', 'The old letters']]] }),

  U('Medicine and bioethics', 'Treatment, the health system and hard choices', `
    <h3>Should it be allowed?</h3>
    <p><b>Дали треба да се дозволи…?</b> = Should … be allowed? <b>Тоа не смее да се дозволи.</b> = That must not be allowed.</p>
    <h3>Whether</h3>
    <p><b>дали</b> also means “whether” inside a sentence: <b>Не знам дали е етички.</b> = I do not know whether it is ethical.</p>
    <h3>Medical words</h3>
    <p>Many are international: <b>терапија, дијагноза, хирург, вакцина</b>. Stress follows the Macedonian rule: <b>ди-ЈАГ-но-за</b>.</p>`, [
    L('Treatment', [
      ['терапија', 'therapy / treatment', 'therapy', 'treatment'],
      ['дијагноза', 'diagnosis'],
      ['хирург', 'surgeon'],
      ['лекува', 'to treat / to cure', 'to treat', 'to cure', 'to heal'],
      ['закрепне', 'to recover', 'recover', 'recovered'],
      ['ефект', 'effect'],
    ], [
      ['Терапијата трае шест месеци.', 'The treatment lasts six months.', 'The therapy lasts six months.'],
      ['Дијагнозата беше погрешна.', 'The diagnosis was wrong.', 'The diagnosis was incorrect.'],
      ['Хирургот оперираше пет часа.', 'The surgeon operated for five hours.'],
      ['Оваа болест може да се лекува.', 'This disease can be treated.', 'This illness can be treated.', 'This disease is treatable.'],
      ['Брзо закрепна по операцијата.', 'She recovered quickly after the operation.', 'He recovered quickly after the surgery.', 'He recovered quickly after the operation.'],
      ['Лекот има несакани ефекти.', 'The medicine has side effects.', 'The drug has side effects.'],
    ]),
    L('The health system', [
      ['здравство', 'healthcare / health system', 'healthcare', 'health care', 'health system'],
      ['приватен', 'private'],
      ['јавен', 'public'],
      ['упат', 'referral'],
      ['специјалист', 'specialist'],
      ['партиципација', 'co-payment / patient contribution', 'co-payment', 'patient contribution'],
    ], [
      ['Јавното здравство има недостиг од лекари.', 'The public health system is short of doctors.', 'Public healthcare lacks doctors.'],
      ['Во приватна болница не се чека.', 'In a private hospital you do not wait.', 'There is no waiting in a private hospital.'],
      ['Јавните болници се бесплатни, но преполни.', 'Public hospitals are free, but overcrowded.', 'Public hospitals are free but overcrowded.'],
      ['За специјалист ви треба упат од матичниот лекар.', 'For a specialist you need a referral from your family doctor.', 'You need a referral from your GP to see a specialist.'],
      ['Партиципацијата е мала, но за пензионерите е голем трошок.', 'The co-payment is small, but for pensioners it is a big expense.'],
    ]),
    L('Hard choices', [
      ['евтаназија', 'euthanasia'],
      ['донор', 'donor'],
      ['орган', 'organ / body (authority)', 'organ', 'body', 'authority'],
      ['дилема', 'dilemma'],
      ['клонирање', 'cloning'],
      ['достоинство', 'dignity'],
    ], [
      ['Евтаназијата е забранета во повеќето земји.', 'Euthanasia is banned in most countries.', 'Euthanasia is forbidden in most countries.'],
      ['Станав донор на крв.', 'I became a blood donor.'],
      ['Чекаше три години на нов бубрег, бидејќи немаше орган.', 'He waited three years for a new kidney because there was no organ.', 'She waited three years for a new kidney, as no organ was available.'],
      ['Лекарите се соочија со тешка дилема.', 'The doctors faced a difficult dilemma.', 'The doctors were faced with a hard dilemma.'],
      ['Клонирањето на луѓе е морално неприфатливо.', 'Human cloning is morally unacceptable.', 'Cloning people is morally unacceptable.'],
      ['Секој има право да умре со достоинство.', 'Everyone has the right to die with dignity.'],
    ]),
  ], { title: 'Листа на чекање', lines: [
    ['Ќерка', 'Докторе, колку ќе чека мајка ми на операцијата?', 'Doctor, how long will my mother wait for the operation?'],
    ['Лекар', 'Во јавна болница, околу осум месеци.', 'In a public hospital, about eight months.'],
    ['Ќерка', 'Осум месеци? Таа едвај оди.', 'Eight months? She can barely walk.'],
    ['Лекар', 'Разбирам. Има и приватни клиники, но таму се плаќа.', 'I understand. There are also private clinics, but you pay there.'],
    ['Ќерка', 'Колку чини?', 'How much does it cost?'],
    ['Лекар', 'Околу пет илјади евра.', 'About five thousand euros.'],
    ['Ќерка', 'Тоа е нејзината пензија за две години. Тоа не е никаков избор.', 'That is her pension for two years. That is no choice at all.'],
    ['Лекар', 'Во право сте. Ќе видам дали може да се забрза, бидејќи состојбата ѝ е сериозна.', 'You are right. I will see if it can be speeded up, as her condition is serious.'],
  ], q: [['How long is the wait in a public hospital?', ['About eight months', 'Two weeks', 'Two years']], ['How much does a private clinic cost?', ['About five thousand euros', 'About five hundred euros', 'Nothing']], ['What will the doctor try to do?', ['Speed up the operation', 'Find a cheaper clinic', 'Change the diagnosis']]] }),

  U('Cities and architecture', 'Urban planning, housing and public space', `
    <h3>Built, being built</h3>
    <p><b>е изграден</b> = has been built; <b>се гради</b> = is being built; <b>ќе биде изграден</b> = will be built: <b>Се гради нов мост.</b></p>
    <h3>Floors</h3>
    <p><b>кат</b> = floor: <b>на трет кат</b>. The ground floor is <b>приземје</b>. A ten-storey building is <b>десеткатна зграда</b>.</p>
    <h3>Instead of, rather than</h3>
    <p><b>наместо</b> + noun, <b>наместо да</b> + verb: <b>Наместо паркови, градат згради.</b></p>`, [
    L('Urban planning', [
      ['урбанизам', 'urban planning / urbanism', 'urban planning', 'town planning', 'urbanism'],
      ['градба', 'construction / building work', 'construction', 'building work', 'building'],
      ['дозвола', 'permit / licence / permission', 'permit', 'licence', 'license', 'permission'],
      ['површина', 'area / surface', 'area', 'surface', 'space'],
      ['бесправен', 'illegal / unlawful (building)', 'illegal', 'unlawful', 'unlicensed'],
      ['реконструкција', 'reconstruction / renovation', 'reconstruction', 'renovation'],
    ], [
      ['Урбанизмот во Скопје е хаотичен.', 'Urban planning in Skopje is chaotic.', 'Town planning in Skopje is chaotic.'],
      ['Градбата на новата болница почна лани.', 'Construction of the new hospital started last year.', 'Building work on the new hospital began last year.'],
      ['Изградија згради без дозвола.', 'They put up buildings without a permit.', 'They built buildings without a permit.'],
      ['Градот има малку зелени површини.', 'The city has few green spaces.', 'The city has little green space.', 'The town has few green areas.'],
      ['Во населбата има многу бесправни градби.', 'There are many illegal buildings in the neighbourhood.', 'The neighbourhood has a lot of illegal construction.'],
      ['Реконструкцијата на плоштадот ќе трае две години.', 'The renovation of the square will take two years.', 'The reconstruction of the square will last two years.'],
    ]),
    L('Buildings', [
      ['облакодер', 'skyscraper'],
      ['фасада', 'facade / front (of a building)', 'facade', 'façade', 'front'],
      ['кат', 'floor / storey', 'floor', 'storey', 'story'],
      ['споменик', 'monument / memorial', 'monument', 'memorial', 'statue'],
      ['архитект', 'architect'],
      ['тула', 'brick'],
    ], [
      ['Во Скопје нема вистински облакодери.', 'There are no real skyscrapers in Skopje.', 'Skopje has no real skyscrapers.'],
      ['Новите фасади се во барокен стил.', 'The new facades are in baroque style.', 'The new facades are baroque.'],
      ['Живеам на дванаестиот кат.', 'I live on the twelfth floor.'],
      ['Во центарот има премногу споменици.', 'There are too many monuments in the centre.', 'There are too many statues in the city centre.'],
      ['Зградата ја проектирал јапонски архитект.', 'The building was designed by a Japanese architect.', 'A Japanese architect designed the building.'],
      ['Старите куќи се од тула и камен.', 'The old houses are made of brick and stone.', 'The old houses are built of brick and stone.'],
    ]),
    L('City life', [
      ['гужва', 'crowd / traffic jam / rush', 'crowd', 'traffic jam', 'rush', 'crush'],
      ['анонимност', 'anonymity'],
      ['предградие', 'suburb / outskirts', 'suburb', 'outskirts', 'suburbs'],
      ['пешак', 'pedestrian'],
      ['кафеана', 'tavern / traditional restaurant', 'tavern', 'pub', 'inn'],
      ['ритам', 'rhythm / pace', 'rhythm', 'pace'],
    ], [
      ['Во петок попладне има голема гужва.', 'On Friday afternoon there is a big traffic jam.', 'There is heavy traffic on Friday afternoons.', 'It is very crowded on Friday afternoon.'],
      ['Во големиот град уживам во анонимноста.', 'In the big city I enjoy the anonymity.', 'I enjoy the anonymity of the big city.'],
      ['Многу семејства се селат во предградијата.', 'Many families are moving to the suburbs.', 'Many families move to the suburbs.'],
      ['Пешаците немаат каде да одат од паркираните автомобили.', 'Pedestrians have nowhere to walk because of parked cars.', 'Pedestrians have no room to walk because of the parked cars.'],
      ['Во старата чаршија има кафеани со жива музика.', 'In the old bazaar there are taverns with live music.', 'The old bazaar has taverns with live music.'],
      ['Ритамот во градот е многу брз.', 'The pace of life in the city is very fast.', 'The rhythm of the city is very fast.'],
    ]),
  ], { title: 'Паркот или зградата?', lines: [
    ['Жителка', 'Слушнавте ли? На местото на паркот ќе градат деветкатна зграда.', 'Did you hear? They are going to build a nine-storey building where the park is.'],
    ['Сосед', 'Не може! Имаат ли дозвола?', 'They cannot! Do they have a permit?'],
    ['Жителка', 'Велат дека општината ја издала минатиот месец.', 'They say the municipality issued it last month.'],
    ['Сосед', 'Тоа е последната зелена површина во населбата.', 'That is the last green space in the neighbourhood.'],
    ['Жителка', 'Затоа организираме протест во сабота пред општината.', 'That is why we are organising a protest in front of the municipality on Saturday.'],
    ['Сосед', 'Ќе дојдам. Децата немаат каде да играат и сега.', 'I will come. The children already have nowhere to play.'],
    ['Жителка', 'А и гужвата ќе биде уште поголема со уште двесте автомобили.', 'And the traffic will be even worse with two hundred more cars.'],
    ['Сосед', 'Наместо паркови, градат паркинзи. Тоа е нашиот урбанизам.', 'Instead of parks, they build car parks. That is our urban planning.'],
  ], q: [['What will replace the park?', ['A nine-storey building', 'A car park', 'A school']], ['Who issued the permit?', ['The municipality', 'The government', 'The residents']], ['What are the residents organising?', ['A protest', 'A party', 'A petition to the court']]] }),

  U('Values and ideas', 'Philosophy, meaning and what matters', `
    <h3>Abstract nouns</h3>
    <p>Endings to recognise: <b>-ост</b> (<b>вредност, вечност</b>), <b>-ство</b> (<b>достоинство, здравство</b>), <b>-ње</b> (<b>постоење, однесување</b>), <b>-ие</b> (<b>лицемерие</b>).</p>
    <h3>It is worth</h3>
    <p><b>вреди да</b> = it is worth: <b>Дали вреди да се живее така?</b> <b>Не вреди.</b> = It is not worth it.</p>
    <h3>Whatever happens</h3>
    <p><b>што и да се случи</b> = whatever happens; <b>како и да е</b> = anyway, be that as it may.</p>`, [
    L('Big questions', [
      ['смисла', 'meaning / sense / point', 'meaning', 'sense', 'point'],
      ['постоење', 'existence'],
      ['душа', 'soul'],
      ['вечност', 'eternity'],
      ['судбина', 'fate / destiny', 'fate', 'destiny'],
      ['вера', 'faith / religion / belief', 'faith', 'religion', 'belief'],
    ], [
      ['Која е смислата на животот?', 'What is the meaning of life?'],
      ['Филозофите со векови се прашуваат за постоењето.', 'Philosophers have wondered about existence for centuries.', 'For centuries philosophers have asked about existence.'],
      ['Тој е добра душа.', 'He is a good soul.', 'He is a kind soul.'],
      ['Чекањето ми изгледаше како вечност.', 'The wait seemed like an eternity to me.', 'The waiting felt like an eternity.'],
      ['Не верувам во судбина.', 'I do not believe in fate.', 'I do not believe in destiny.'],
      ['Верата е многу лична работа.', 'Faith is a very personal matter.', 'Religion is a very personal thing.'],
    ]),
    L('Right and wrong', [
      ['зло', 'evil / harm', 'evil', 'harm', 'wrong'],
      ['совест', 'conscience'],
      ['грев', 'sin'],
      ['праведен', 'just / fair / righteous', 'just', 'fair', 'righteous'],
      ['чест', 'honour', 'honor'],
      ['лицемерие', 'hypocrisy'],
    ], [
      ['Доброто и злото живеат во секој човек.', 'Good and evil live in every person.', 'Good and evil live in everyone.'],
      ['Совеста не ме остава да спијам.', 'My conscience will not let me sleep.', 'My conscience does not let me sleep.'],
      ['Грев е да се фрла леб.', 'It is a sin to throw bread away.', 'Throwing bread away is a sin.'],
      ['Тоа не е праведно.', 'That is not fair.', 'That is not just.', 'It is not fair.'],
      ['Ми е чест да бидам тука.', 'It is an honour for me to be here.', 'It is an honour to be here.'],
      ['Тоа е чисто лицемерие.', 'That is pure hypocrisy.', 'It is pure hypocrisy.'],
    ]),
    L('What matters', [
      ['вредност', 'value / worth', 'value', 'worth'],
      ['приоритет', 'priority'],
      ['благосостојба', 'well-being / welfare / prosperity', 'well-being', 'welfare', 'prosperity'],
      ['материјален', 'material'],
      ['задоволен', 'satisfied / content / pleased', 'satisfied', 'content', 'pleased'],
      ['исполнет', 'fulfilled / full', 'fulfilled', 'full', 'accomplished'],
    ], [
      ['Семејството е најголемата вредност за мене.', 'Family is the greatest value for me.', 'For me, family matters most.'],
      ['Здравјето ми е приоритет.', 'My health is my priority.', 'Health is my priority.'],
      ['Парите не ја гарантираат благосостојбата.', 'Money does not guarantee well-being.', 'Money does not guarantee welfare.'],
      ['Материјалните работи не носат среќа.', 'Material things do not bring happiness.'],
      ['Задоволен сум со малку.', 'I am content with little.', 'I am satisfied with little.', '~Задоволна сум со малку.'],
      ['Се чувствувам исполнет кога помагам на другите.', 'I feel fulfilled when I help others.', '~Се чувствувам исполнета кога помагам на другите.'],
    ]),
  ], { title: 'Разговор на клупа', lines: [
    ['Дедо', 'Знаеш ли што научив за осумдесет години?', 'Do you know what I have learned in eighty years?'],
    ['Внука', 'Што, дедо?', 'What, Grandpa?'],
    ['Дедо', 'Дека парите се враќаат, а времето не.', 'That money comes back, but time does not.'],
    ['Внука', 'Но без пари нема ни благосостојба.', 'But without money there is no well-being either.'],
    ['Дедо', 'Точно. Но кога ќе ме погребаат, никој нема да каже колку сум имал.', 'True. But when they bury me, nobody will say how much I had.'],
    ['Внука', 'Туку што ќе кажат?', 'So what will they say?'],
    ['Дедо', 'Дали сум бил чесен човек. Дали сум помагал. Тоа е сета смисла.', 'Whether I was an honest man. Whether I helped. That is the whole point.'],
    ['Внука', 'Ќе ги запишам твоите зборови, дедо.', 'I will write down your words, Grandpa.'],
  ], q: [['What does Grandpa say comes back?', ['Money', 'Time', 'Youth']], ['What will people remember, according to him?', ['Whether he was honest and helped', 'How rich he was', 'Where he lived']], ['How old is Grandpa?', ['About eighty', 'About sixty', 'About a hundred']]] }),
);
Object.assign(C.gloss, {
  'персоналот': 'the staff', 'информиран': 'informed', 'промените': 'the changes', 'добриот': 'the good', 'мотивирам': '(I) motivate', 'природен': 'natural', 'искрена': 'honest / sincere (f.)',
  'повратна': 'returning (повратна информација = feedback)', 'раководството': 'the management', 'одобри': 'approved', 'стратегијата': 'the strategy', 'дневен': 'daily (дневен ред = agenda)', 'ред': 'order / row / queue',
  'води': '(he, she) leads / keeps', 'предлогот': 'the proposal', 'прифатен': 'accepted', 'едногласно': 'unanimously', 'гласаме': '(we) vote', 'кратка': 'short (f.)', 'седницата': 'the session',
  'закажана': 'scheduled (f.)', 'четврток': 'Thursday', 'најтешката': 'the hardest (f.)', 'одлучиле': 'decided (не сме одлучиле = we have not decided)', 'последици': 'consequences',
  'неизвесноста': 'the uncertainty', 'полоша': 'worse (f.)', 'лошата': 'the bad (f.)', 'успеа': 'managed / succeeded', 'нејзиниот': 'her (the, m.)', 'говор': 'speech', 'тврдењето': 'the claim',
  'факти': 'facts', 'нагласам': '(I) stress / emphasise', 'придонес': 'contribution', 'адвокатот': 'the lawyer', 'побиваше': 'was refuting / kept refuting', 'докази': 'evidence / proofs',
  'реториката': 'the rhetoric', 'му': 'to him / his', 'содржината': 'the content', 'слаба': 'weak (f.)', 'политичарите': 'the politicians', 'манипулираат': '(they) manipulate', 'бројките': 'the figures / the numbers',
  'министерот': 'the minister', 'даде': 'gave', 'изборните': 'the election (adj.)', 'ветувања': 'promises', 'ретко': 'rarely / seldom', 'исполнуваат': 'fulfil (се исполнуваат = are kept)', 'признаам': '(I) admit',
  'бевте': '(you) were (polite / plural)', 'ниту': 'neither / not even', 'уморна': 'tired (f.)', 'продолжи': 'continued / carried on', 'грешите': '(you) are wrong (polite)', 'планот': 'the plan',
  'слабости': 'weaknesses', 'документи': 'documents', 'потребни': 'needed / necessary (plural)', 'барањето': 'the application', 'поднесува': 'submits (се поднесува = is submitted)', 'лично': 'in person / personally',
  'шалтерот': 'the counter', 'документот': 'the document', 'администрацијата': 'the administration', 'бавна': 'slow (f.)', 'комплицирана': 'complicated (f.)', 'новите': 'the new (plural)', 'прописи': 'regulations',
  'стапуваат': '(they) come (стапуваат во сила = come into force)', 'сила': 'force / strength', 'први': 'first', 'јули': 'July', 'донесе': 'passed / brought', 'лебот': 'the bread', 'спротивна': 'contrary (f.)',
  'уставот': 'the Constitution', 'обратете': 'turn to / contact (обратете се = contact)', 'надлежниот': 'the competent / responsible', 'исклучоци': 'exceptions', 'носењето': 'the wearing / carrying', 'маска': 'mask',
  'подносителот': 'the applicant', 'полнолетен': 'of age / adult', 'наведените': 'the stated / the listed', 'точни': 'correct / accurate (plural)', 'рокот': 'the deadline', 'пријавување': 'applying / registering',
  'молиме': '(we) ask (ве молиме = please)', 'ставете': 'put! (polite)', 'тука': 'here', 'нотар': 'notary', 'нѐ': 'us', 'анксиозноста': 'the anxiety', 'честа': 'common / frequent (f.)', 'гледаше': 'was watching',
  'ќерката': 'the daughter', 'зависта': 'the envy', 'лош': 'bad', 'советник': 'adviser / counsellor', 'фаќа': 'catches / grips', 'несреќата': 'the accident', 'долго': 'for a long time / long', 'стравот': 'the fear',
  'доаѓа': 'comes', 'потсвеста': 'the subconscious', 'сеќавања': 'memories', 'носете': 'bring! / carry! (носете заклучоци = draw conclusions)', 'заклучоци': 'conclusions', 'пребрзо': 'too quickly',
  'факт': 'fact', 'некакви': 'some kind of (plural)', 'предрасуди': 'prejudices', 'неговото': 'his (the, n.)', 'неприфатливо': 'unacceptable (n.)', 'реагираше': '(you, he, she) reacted', 'слушна': 'heard',
  'недостига': 'is lacking / missing', 'кае': 'regrets (се кае)', 'конфликт': 'conflict', 'глобализацијата': 'the globalisation', 'предностите': 'the advantages', 'проблемите': 'the problems',
  'мултинационалните': 'the multinational', 'компании': 'companies', 'плаќаат': '(they) pay', 'културното': 'the cultural', 'огромно': 'huge (n.)', 'трговијата': 'the trade', 'соседите': 'the neighbours',
  'зависноста': 'the dependence', 'увоз': 'imports / import', 'опасна': 'dangerous (f.)', 'реши': 'solve (да се реши = to be solved)', 'визата': 'the visa', 'добива': 'gets (се добива = is obtained)',
  'амбасадата': 'the embassy', 'стана': 'became', 'членка': 'member (f.)', 'воениот': 'the military', '2020': '2020 (две илјади и дваесетта)', 'санкциите': 'the sanctions', 'погодија': '(they) hit / affected',
  'преговорите': 'the negotiations', 'траат': '(they) last', 'држава': 'state / country', 'брани': 'defends', 'регионот': 'the region', 'инфраструктурата': 'the infrastructure', 'селата': 'the villages',
  'корупцијата': 'the corruption', 'најголемата': 'the biggest (f.)', 'пречка': 'obstacle', 'реформата': 'the reform', 'судството': 'the judiciary', 'неопходна': 'necessary / essential (f.)', 'животниот': 'the living (adj.)',
  'подобрува': 'improves (се подобрува)', 'направивме': '(we) made / did', 'вештачката': 'the artificial', 'интелигенција': 'intelligence', 'начинот': 'the way / the manner', 'работиме': '(we) work',
  'алгоритмот': 'the algorithm', 'одлучува': 'decides', 'автоматизацијата': 'the automation', 'работни': 'working (работни места = jobs)', 'места': 'places', 'роботите': 'the robots', 'фабриките': 'the factories',
  'компаниите': 'the companies', 'огромни': 'huge (plural)', 'количини': 'amounts / quantities', 'контролата': 'the control', 'приватноста': 'the privacy', 'човеково': 'human (n.)', 'камерите': 'the cameras',
  'улиците': 'the streets', 'значат': '(they) mean', 'постојан': 'constant', 'споделувајте': 'share! (polite)', 'личните': 'the personal', 'ваша': 'your (f., polite)', 'смееме': '(we) may / are allowed',
  'користиме': '(we) use', 'јасна': 'clear (f.)', 'моќта': 'the power', 'хакерите': 'the hackers', 'влегле': 'got in (reported)', 'системот': 'the system', 'министерството': 'the ministry',
  'технологијата': 'the technology', 'етиката': 'the ethics', 'морално': 'moral / morally (n.)', 'автономниот': 'the autonomous / self-driving', 'згреши': 'makes a mistake', 'државата': 'the state',
  'бараме': '(we) demand / look for', 'целосна': 'complete / full (f.)', 'алгоритмите': 'the algorithms', 'можат': '(they) can', 'бидат': '(they) be', 'пристрасни': 'biased (plural)', 'неговите': 'his (the, plural)',
  'реченици': 'sentences', 'сложени': 'complex (plural)', 'прочитај': 'read!', 'првиот': 'the first', 'гласно': 'aloud / loudly', 'нараторот': 'the narrator', 'кажува': 'tells / says', 'вистината': 'the truth',
  'струшки': 'of Struga (adj.)', 'секојдневен': 'everyday', 'прецизно': 'precise / precisely', 'идиомите': 'the idioms', 'преведуваат': 'translate (тешко се преведуваат = are hard to translate)', 'речено': 'said / meant',
  'сфаќај': 'take / understand! (не сфаќај = do not take)', 'користат': '(they) use', 'полн': 'full', 'празни': 'empty (plural)', 'фрази': 'phrases', 'бели': 'white (plural)', 'мугри': 'dawns (Бели мугри = White Dawns, poems by Racin)',
  'крале': 'King (Крале Марко = Prince Marko, folk hero)', 'народните': 'the folk', 'учител': 'teacher', 'опишува': 'describes', 'преведена': 'translated (f.)', 'препрочитувам': '(I) reread', 'истата': 'the same (f.)',
  'терапијата': 'the therapy', 'дијагнозата': 'the diagnosis', 'погрешна': 'wrong (f.)', 'хирургот': 'the surgeon', 'оперираше': 'operated', 'болест': 'illness / disease', 'закрепна': 'recovered', 'несакани': 'unwanted (несакани ефекти = side effects)',
  'ефекти': 'effects', 'јавното': 'the public (n.)', 'недостиг': 'shortage / lack', 'лекари': 'doctors', 'приватна': 'private (f.)', 'чека': 'waits (не се чека = there is no waiting)', 'јавните': 'the public (plural)',
  'болници': 'hospitals', 'бесплатни': 'free (plural)', 'преполни': 'overcrowded (plural)', 'матичниот': 'the family (doctor)', 'партиципацијата': 'the co-payment', 'евтаназијата': 'the euthanasia', 'повеќето': 'most / the majority',
  'станав': '(I) became', 'чекаше': 'waited / was waiting', 'бубрег': 'kidney', 'немаше': 'there was not', 'лекарите': 'the doctors', 'соочија': 'faced (се соочија)', 'клонирањето': 'the cloning', 'умре': 'die',
  'урбанизмот': 'the urban planning', 'хаотичен': 'chaotic', 'градбата': 'the construction', 'почна': 'started / began', 'изградија': '(they) built', 'зелени': 'green (plural)', 'површини': 'areas / spaces',
  'бесправни': 'illegal (plural)', 'градби': 'buildings / constructions', 'реконструкцијата': 'the reconstruction', 'вистински': 'real / true', 'облакодери': 'skyscrapers', 'фасади': 'facades', 'барокен': 'baroque',
  'дванаестиот': 'the twelfth', 'споменици': 'monuments', 'проектирал': 'designed (reported)', 'јапонски': 'Japanese', 'старите': 'the old (plural)', 'куќи': 'houses', 'камен': 'stone', 'попладне': 'afternoon / in the afternoon',
  'големиот': 'the big', 'уживам': '(I) enjoy', 'анонимноста': 'the anonymity', 'селат': 'move (се селат)', 'предградијата': 'the suburbs', 'пешаците': 'the pedestrians', 'немаат': '(they) do not have',
  'одат': '(they) go / walk', 'паркираните': 'the parked', 'автомобили': 'cars', 'старата': 'the old (f.)', 'чаршија': 'bazaar / old market quarter', 'кафеани': 'taverns', 'жива': 'live / alive (f.)', 'ритамот': 'the rhythm / the pace',
  'брз': 'fast / quick', 'смислата': 'the meaning', 'филозофите': 'the philosophers', 'прашуваат': 'wonder (се прашуваат)', 'постоењето': 'the existence', 'чекањето': 'the waiting', 'изгледаше': 'seemed / looked',
  'верата': 'the faith', 'лична': 'personal (f.)', 'доброто': 'the good', 'злото': 'the evil', 'совеста': 'the conscience', 'остава': 'lets / leaves', 'фрла': 'throw (да се фрла = to throw away)', 'праведно': 'fair / just (n.)',
  'чисто': 'pure / clean (n.)', 'семејството': 'the family', 'здравјето': 'the health', 'гарантираат': '(they) guarantee', 'благосостојбата': 'the well-being', 'материјалните': 'the material', 'носат': '(they) bring / carry',
  'чувствувам': '(I) feel (се чувствувам)', 'помагам': '(I) help', 'другите': 'the others',
});
})();
