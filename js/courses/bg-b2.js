// OpenFluent: Bulgarian course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a story.
// Same formats as bg.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.bg;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>On condition that</h3>
    <p><b>при условие че</b> = on condition that: <b>Ще се съглася, при условие че получа повече време.</b> Also <b>стига да</b> = as long as: <b>Стига да ми плащат навреме.</b></p>
    <h3>Despite: въпреки</h3>
    <p><b>въпреки</b> + noun = despite: <b>въпреки риска</b>. <b>въпреки че</b> + a clause = although: <b>Въпреки че е млад, има много опит.</b></p>
    <h3>They did it: no “someone”</h3>
    <p>Bulgarian often uses “they” for an unnamed doer, where English uses the passive: <b>Уволниха го.</b> = He was fired. <b>Повишиха я.</b> = She was promoted.</p>`, [
    L('Applying', [
      ['позиция', 'position (job) / stance', 'position', 'post', 'stance'],
      ['кандидат', 'candidate / applicant', 'candidate', 'applicant'],
      ['умение', 'skill / ability', 'skill', 'ability'],
      ['автобиография', 'CV / résumé', 'CV', 'résumé', 'resume', 'autobiography'],
      ['изискване', 'requirement'],
      ['назначавам', 'to appoint / to hire', 'to appoint', 'to hire', 'to employ'],
    ], [
      ['Кандидатствам за позицията на ръководител на екип.', 'I am applying for the position of team leader.', 'I am applying for the team leader position.', "I am applying for the team leader's position."],
      ['Кандидатите трябва да владеят два езика.', 'Candidates must speak two languages.', 'Applicants must have a command of two languages.', 'Candidates must know two languages.', 'The candidates must speak two languages.'],
      ['Фирмата назначи десет нови служители.', 'The company hired ten new employees.', 'The company has taken on ten new staff.', 'The company appointed ten new employees.', 'The company has hired ten new employees.'],
      ['Моля, изпратете автобиография до петък.', 'Please send a CV by Friday.', 'Please send your CV by Friday.', 'Please send your résumé by Friday.', 'Please send your resume by Friday.'],
      ['Отговарям на всички изисквания.', 'I meet all the requirements.', 'I meet all requirements.', 'I fulfil all the requirements.'],
      ['Най-важното умение е да слушаш.', 'The most important skill is listening.', 'The most important skill is to listen.', 'The most important skill is knowing how to listen.'],
    ]),
    L('Getting ahead', [
      ['повишение', 'promotion'],
      ['увеличение', 'increase / rise', 'increase', 'rise', 'raise'],
      ['задача', 'task / problem (maths)', 'task', 'assignment', 'problem'],
      ['отговорен', 'responsible / in charge', 'responsible', 'in charge'],
      ['ценя', 'to value / to appreciate', 'to value', 'to appreciate', 'to prize'],
      ['продуктивност', 'productivity'],
    ], [
      ['Получи повишение само след година.', 'She got a promotion after only a year.', 'He got a promotion after only a year.', 'She was promoted after just a year.', 'He was promoted after just a year.', 'She was promoted after only a year.', 'He was promoted after only a year.'],
      ['Ще поискам от шефа увеличение на заплатата.', 'I will ask the boss for a pay rise.', 'I will ask my boss for a raise.', 'I am going to ask my boss for a pay rise.', 'I will ask my boss for a pay rise.', 'I will ask the boss for a raise.'],
      ['Никой не цени работата ми.', 'Nobody values my work.', 'No one appreciates my work.', 'Nobody appreciates my work.', 'No one values my work.'],
      ['Кой е отговорен за тази задача?', 'Who is responsible for this task?', 'Who is in charge of this task?'],
      ['С музика продуктивността ми се повишава.', 'With music my productivity goes up.', 'My productivity goes up with music.', 'Music increases my productivity.', 'With music, my productivity increases.'],
      ['Ще се съглася, при условие че получа повече време.', 'I will agree, on condition that I get more time.', 'I will agree on condition that I get more time.', 'I will agree, provided that I get more time.', 'I will agree provided I get more time.'],
    ]),
    L('Changing jobs', [
      ['уволнявам', 'to fire / to dismiss', 'to fire', 'to dismiss', 'to sack', 'to lay off'],
      ['безработица', 'unemployment'],
      ['риск', 'risk'],
      ['професия', 'profession / occupation', 'profession', 'occupation', 'trade'],
      ['напускам', 'to leave / to quit', 'to leave', 'to quit', 'to resign'],
      ['предизвестие', 'notice (before leaving a job)', 'notice', 'notice period'],
    ], [
      ['Уволниха го без предупреждение.', 'They fired him without warning.', 'He was fired without warning.', 'They dismissed him without warning.', 'He was dismissed without warning.', 'He was sacked without warning.', '=Без предупреждение го уволниха.'],
      ['Подадох предизвестие в понеделник.', 'I handed in my notice on Monday.', 'I gave notice on Monday.', 'On Monday I handed in my notice.', 'I gave in my notice on Monday.', '=В понеделник подадох предизвестие.'],
      ['Въпреки риска реши да отвори собствена фирма.', 'Despite the risk, he decided to open his own company.', 'Despite the risk, she decided to start her own company.', 'Despite the risk, he decided to start his own company.', 'In spite of the risk, she decided to open her own company.', 'Despite the risk, she decided to open her own company.', 'In spite of the risk, he decided to open his own company.'],
      ['Безработицата сред младите е висока.', 'Unemployment among young people is high.', 'Youth unemployment is high.', 'Unemployment among the young is high.'],
      ['Никога не съжалих, че напуснах.', 'I never regretted leaving.', 'I have never regretted leaving.', 'I never regretted that I left.', 'I have never regretted that I left.'],
      ['Каква е професията ви?', 'What is your profession?', 'What is your occupation?', 'What do you do for a living?', '~Каква е професията ти?'],
    ]),
  ], { title: 'Нова глава', lines: [
    ['Калоян', 'Вярно ли е, че си подала предизвестие?', 'Is it true that you have handed in your notice?'],
    ['Симона', 'Да. Десет години работих така, сякаш животът ми зависеше от това.', 'Yes. For ten years I worked as if my life depended on it.'],
    ['Калоян', 'Но ти току-що получи повишение!', 'But you have only just been promoted!'],
    ['Симона', 'Точно затова. Разбрах, че не го искам.', 'That is exactly why. I realised I did not want it.'],
    ['Калоян', 'И какво ще правиш сега?', 'And what will you do now?'],
    ['Симона', 'Отварям пекарна с братовчедка си във Велико Търново.', 'I am opening a bakery with my cousin in Veliko Tarnovo.'],
    ['Калоян', 'Не те ли е страх?', 'Are you not afraid?'],
    ['Симона', 'Страх ме е. Но още повече ме беше страх да остана.', 'I am. But I was even more afraid of staying.'],
  ], q: [['How long did Simona work at the company?', ['Ten years', 'Two years', 'One year']], ['What had just happened before she resigned?', ['She was promoted', 'She was fired', 'She fell ill']], ['What is she opening?', ['A bakery', 'A café', 'A bookshop']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>The passive with съм</h3>
    <p><b>съм</b> + a past participle in <b>-н</b> or <b>-т</b> makes the passive: <b>Репортажът е заснет в Родопите.</b> = The report was filmed in the Rhodopes. <b>Новината беше публикувана вчера.</b> The participle agrees: <b>публикуван, публикувана, публикувано, публикувани</b>.</p>
    <h3>According to</h3>
    <p><b>според</b> + noun or pronoun: <b>според източници</b>, <b>според проучването</b>, <b>според мен</b>. <b>Говори се, че…</b> = It is said that…</p>
    <h3>Media words</h3>
    <p><b>медиите</b> = the media (plural), <b>новина</b> = one piece of news, <b>новините</b> = the news. <b>в ефир</b> = on air, <b>на живо</b> = live.</p>`, [
    L('The news', [
      ['заглавие', 'headline / title', 'headline', 'title'],
      ['източник', 'source'],
      ['предаване', 'programme / broadcast', 'programme', 'program', 'broadcast', 'show'],
      ['репортаж', 'report (on TV or radio)', 'report', 'news report'],
      ['водещ', 'presenter / host / leading', 'presenter', 'host', 'leading', 'anchor'],
      ['ефир', 'the air (broadcasting)', 'air', 'on air'],
    ], [
      ['Видя ли заглавието на първа страница?', 'Did you see the headline on the front page?', 'Have you seen the headline on the front page?'],
      ['Според източници министърът ще подаде оставка.', 'According to sources, the minister will resign.', 'Sources say the minister will resign.', 'According to sources the minister is going to resign.', 'According to sources, the minister is going to resign.'],
      ['Предаването започва в девет вечерта.', 'The programme starts at nine in the evening.', 'The show starts at nine in the evening.', 'The program starts at nine in the evening.', 'The programme begins at nine in the evening.'],
      ['Репортажът е заснет в Родопите.', 'The report was filmed in the Rhodopes.', 'The report was shot in the Rhodope Mountains.', 'The report was filmed in the Rhodope Mountains.', 'The report has been filmed in the Rhodopes.'],
      ['Водещата е много популярна.', 'The presenter is very popular.', 'The host is very popular.'],
      ['Сега сме в ефир.', 'We are on air now.', 'Now we are on air.', 'We are live now.'],
    ]),
    L('Social networks', [
      ['публикация', 'post (online) / publication', 'post', 'publication'],
      ['коментар', 'comment'],
      ['последовател', 'follower'],
      ['споделям', 'to share', 'I share', 'share'],
      ['харесване', 'like (online)', 'like', 'likes'],
      ['фалшив', 'fake / false', 'fake', 'false', 'counterfeit'],
    ], [
      ['Публикацията ѝ събра хиляди харесвания.', 'Her post got thousands of likes.', 'Her post collected thousands of likes.', 'Her post received thousands of likes.'],
      ['Не чета коментарите.', 'I do not read the comments.', 'I never read the comments.'],
      ['Той има повече от милион последователи.', 'He has more than a million followers.', 'He has over a million followers.', 'He has got more than a million followers.'],
      ['Тя сподели снимката с приятелите си.', 'She shared the photo with her friends.', 'She shared the picture with her friends.'],
      ['Това е фалшива новина.', 'That is fake news.', 'This is fake news.', 'This is a fake news story.', 'That is a fake news story.'],
      ['Не споделяй всичко в интернет.', 'Do not share everything on the internet.', 'Do not share everything online.', '~Не споделяйте всичко в интернет.'],
    ]),
    L('Public opinion', [
      ['проучване', 'survey / study / research', 'survey', 'study', 'research', 'poll'],
      ['анкета', 'questionnaire / poll', 'questionnaire', 'poll', 'survey'],
      ['гражданин', 'citizen'],
      ['доверие', 'trust / confidence', 'trust', 'confidence'],
      ['мнозинство', 'majority'],
      ['критикувам', 'to criticise', 'to criticize', 'I criticise'],
    ], [
      ['Според последното проучване хората са недоволни.', 'According to the latest survey, people are dissatisfied.', 'According to the latest poll, people are unhappy.', 'According to the latest survey people are unhappy.', 'According to the latest survey, people are unhappy.'],
      ['Попълнете анкетата, моля.', 'Please fill in the questionnaire.', 'Please fill out the survey.', 'Please complete the questionnaire.', 'Fill in the questionnaire, please.'],
      ['Всеки гражданин има право на мнение.', 'Every citizen has the right to an opinion.', 'Every citizen has a right to an opinion.', 'Every citizen is entitled to an opinion.'],
      ['Доверието в медиите намалява.', 'Trust in the media is falling.', 'Trust in the media is decreasing.', 'Confidence in the media is falling.', 'Trust in the media is declining.'],
      ['Мнозинството е против новия закон.', 'The majority is against the new law.', 'The majority are against the new law.'],
      ['Лесно е да критикуваш.', 'It is easy to criticise.', 'It is easy to criticize.', 'Criticising is easy.'],
    ]),
  ], { title: 'Новината, която не беше', lines: [
    ['Мила', 'Видя ли? Пишат, че от догодина училищата ще започват в девет.', 'Did you see? They are writing that from next year schools will start at nine.'],
    ['Калоян', 'Къде го прочете?', 'Where did you read that?'],
    ['Мила', 'Една приятелка го сподели. Има хиляди харесвания.', 'A friend shared it. It has thousands of likes.'],
    ['Калоян', 'А какъв е източникът?', 'And what is the source?'],
    ['Мила', 'Някакъв сайт… Не знам. Не го познавам.', 'Some website… I do not know. I have never heard of it.'],
    ['Калоян', 'Проверих. Министерството казва, че това е фалшива новина.', 'I checked. The ministry says it is fake news.'],
    ['Мила', 'Жалко! А аз вече се зарадвах, че ще спя повече.', 'What a pity! And I was already happy that I would sleep longer.'],
    ['Калоян', 'Следващия път първо провери, после сподели.', 'Next time, check first and share later.'],
  ], q: [['What did the post say?', ['Schools would start at nine', 'Schools would close', 'Holidays would be longer']], ['Where did Mila see it?', ['A friend shared it', 'On TV', 'In a newspaper']], ['What does the ministry say?', ['It is fake news', 'It is true', 'It will happen in two years']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>Will be done: ще бъде</h3>
    <p>The future passive is <b>ще бъде</b> + participle: <b>Резултатите ще бъдат публикувани през март.</b> = The results will be published in March.</p>
    <h3>Than expected</h3>
    <p><b>от очакваното</b> = than expected: <b>по-бързо от очакваното</b>. In the same way: <b>по-добре от планираното</b> = better than planned.</p>
    <h3>Losing and gaining</h3>
    <p><b>Отслабнах с пет килограма.</b> = I lost five kilos (note <b>с</b>). <b>Напълнях</b> or <b>наддадох</b> = I put on weight. <b>на диета съм</b> = I am on a diet.</p>`, [
    L('Research', [
      ['изследване', 'research / study / test', 'research', 'study', 'test', 'medical test'],
      ['учен', 'scientist / learned', 'scientist', 'learned'],
      ['откритие', 'discovery'],
      ['доказвам', 'to prove', 'I prove', 'prove'],
      ['експеримент', 'experiment'],
      ['резултат', 'result / outcome', 'result', 'outcome', 'score'],
    ], [
      ['Изследването продължи пет години.', 'The research lasted five years.', 'The study lasted five years.', 'The research went on for five years.', 'The study lasted for five years.'],
      ['Учените откриха нов вид пеперуда.', 'Scientists discovered a new species of butterfly.', 'The scientists have discovered a new species of butterfly.', 'Scientists have discovered a new kind of butterfly.', 'The scientists discovered a new species of butterfly.', 'Scientists have discovered a new species of butterfly.'],
      ['Това е най-голямото откритие на века.', 'This is the greatest discovery of the century.', 'It is the biggest discovery of the century.', 'This is the biggest discovery of the century.', 'It is the greatest discovery of the century.'],
      ['Трябва да докажем, че сме прави.', 'We have to prove that we are right.', 'We need to prove that we are right.', 'We must prove we are right.', 'We must prove that we are right.'],
      ['Експериментът не успя.', 'The experiment failed.', 'The experiment did not succeed.', 'The experiment was not successful.', 'The experiment did not work.'],
      ['Резултатите ще бъдат публикувани през март.', 'The results will be published in March.'],
    ]),
    L('Healthy habits', [
      ['диета', 'diet'],
      ['тегло', 'weight'],
      ['движение', 'movement / exercise / traffic', 'movement', 'exercise', 'traffic', 'physical activity'],
      ['сън', 'sleep / dream', 'sleep', 'dream'],
      ['витамин', 'vitamin'],
      ['отслабвам', 'to lose weight', 'I lose weight', 'to slim'],
    ], [
      ['От месец съм на диета.', 'I have been on a diet for a month.', 'I have been dieting for a month.'],
      ['Нормалното тегло зависи от ръста.', 'Normal weight depends on height.', 'A normal weight depends on your height.', 'Normal weight depends on your height.'],
      ['Движението е важно на всяка възраст.', 'Exercise is important at any age.', 'Physical activity is important at every age.', 'Movement is important at any age.', 'Exercise is important at every age.'],
      ['Сънят е най-доброто лекарство.', 'Sleep is the best medicine.'],
      ['През зимата пия витамини.', 'In winter I take vitamins.', 'I take vitamins in winter.', 'In the winter I take vitamins.', '=Пия витамини през зимата.'],
      ['Отслабнах с пет килограма.', 'I lost five kilos.', 'I have lost five kilos.', 'I lost five kilograms.', 'I have lost five kilograms.'],
    ]),
    L('The health system', [
      ['болница', 'hospital'],
      ['спешен', 'urgent / emergency', 'urgent', 'emergency'],
      ['осигуровка', 'insurance (contributions)', 'insurance', 'health insurance'],
      ['направление', 'referral / direction', 'referral', 'direction'],
      ['чакалня', 'waiting room'],
      ['личен лекар', 'GP / family doctor', 'GP', 'family doctor', 'general practitioner'],
    ], [
      ['Закараха го в болницата с линейка.', 'They took him to hospital by ambulance.', 'He was taken to hospital by ambulance.', 'They took him to the hospital in an ambulance.', 'He was taken to the hospital by ambulance.', 'They took him to the hospital by ambulance.'],
      ['Това е спешен случай.', 'This is an emergency.', 'It is an emergency.', 'This is an urgent case.'],
      ['Имате ли здравна осигуровка?', 'Do you have health insurance?', 'Have you got health insurance?', '~Имаш ли здравна осигуровка?'],
      ['Личният ми лекар ми даде направление за кардиолог.', 'My GP gave me a referral to a cardiologist.', 'My family doctor gave me a referral to a cardiologist.', 'My doctor referred me to a cardiologist.', 'My GP referred me to a cardiologist.'],
      ['Чакалнята беше пълна.', 'The waiting room was full.'],
      ['В спешното отделение се чака с часове.', 'In the emergency department you wait for hours.', 'People wait for hours in the emergency room.', 'In the emergency department people wait for hours.', 'You wait for hours in the emergency department.'],
    ]),
  ], { title: 'Новото лекарство', lines: [
    ['Журналистката', 'Доктор Петров, вашият екип е открил ново лекарство. Вярно ли е?', 'Doctor Petrov, your team has discovered a new drug. Is that true?'],
    ['Доктор Петров', 'Е, още е рано да се каже. Имаме първи резултати.', 'Well, it is still too early to say. We have the first results.'],
    ['Журналистката', 'И какви са те?', 'And what are they?'],
    ['Доктор Петров', 'При половината пациенти болестта спира. Това е повече, отколкото очаквахме.', 'In half the patients the disease stops. That is more than we expected.'],
    ['Журналистката', 'Кога ще бъде в аптеките?', 'When will it be in pharmacies?'],
    ['Доктор Петров', 'Не преди пет години. Трябват още много изследвания.', 'Not for five years. Many more studies are needed.'],
    ['Журналистката', 'Пет години! Това е много.', 'Five years! That is a long time.'],
    ['Доктор Петров', 'В науката пет години са нищо. Важното е да сме сигурни.', 'In science five years is nothing. What matters is that we are sure.'],
  ], q: [['What has the team found?', ['A new drug', 'A new virus', 'A new hospital']], ['In how many patients does the disease stop?', ['Half', 'All of them', 'A few']], ['When will it be in pharmacies?', ['Not for five years', 'Next year', 'In a few months']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>Every and all: всеки, всички</h3>
    <p><b>всеки</b> = each, every (one at a time), <b>всички</b> = all, everyone (together): <b>Всяко поколение има своите проблеми.</b> <b>Засяга всички.</b> = It affects everyone. <b>своите</b> = its own, their own.</p>
    <h3>Getting more expensive</h3>
    <p>Bulgarian has verbs for rising and falling prices: <b>поскъпва</b> (gets dearer), <b>поевтинява</b> (gets cheaper). <b>Токът поскъпна с десет процента.</b></p>
    <h3>Commands to everyone</h3>
    <p>Signs and campaigns use the <b>вие</b> command: <b>Пестете вода!</b> <b>Гасете лампите!</b> <b>Не изхвърляйте батерии!</b></p>`, [
    L('Climate change', [
      ['климат', 'climate'],
      ['затопляне', 'warming'],
      ['суша', 'drought / dry land', 'drought', 'dry land'],
      ['наводнение', 'flood / flooding', 'flood', 'flooding'],
      ['емисии', 'emissions'],
      ['ледник', 'glacier'],
    ], [
      ['Климатът се променя по-бързо от очакваното.', 'The climate is changing faster than expected.', 'The climate is changing more quickly than expected.'],
      ['Глобалното затопляне засяга всички.', 'Global warming affects everyone.', 'Global warming affects everybody.', 'Global warming affects us all.'],
      ['Тази година имаше тежка суша.', 'This year there was a severe drought.', 'There was a severe drought this year.', 'This year there was a bad drought.', 'There was a bad drought this year.'],
      ['Наводнението унищожи стотици къщи.', 'The flood destroyed hundreds of houses.', 'The flood destroyed hundreds of homes.', 'The floods destroyed hundreds of houses.'],
      ['Трябва да намалим емисиите.', 'We must reduce emissions.', 'We need to reduce emissions.', 'We have to cut emissions.', 'We must cut emissions.', 'We have to reduce emissions.'],
      ['Ледниците в Алпите се топят.', 'The glaciers in the Alps are melting.', 'Glaciers in the Alps are melting.'],
    ]),
    L('Energy', [
      ['енергия', 'energy / power', 'energy', 'power'],
      ['въглища', 'coal'],
      ['слънчев', 'solar / sunny', 'solar', 'sunny'],
      ['ветрогенератор', 'wind turbine'],
      ['централа', 'power station / head office', 'power station', 'power plant', 'head office'],
      ['пестя', 'to save / to economise', 'to save', 'to economise', 'to economize'],
    ], [
      ['България произвежда много енергия от въглища.', 'Bulgaria produces a lot of energy from coal.', 'Bulgaria produces much of its energy from coal.', 'Bulgaria generates a lot of energy from coal.', 'Bulgaria makes a lot of energy from coal.'],
      ['Сложихме слънчеви панели на покрива.', 'We put solar panels on the roof.', 'We have installed solar panels on the roof.', 'We installed solar panels on the roof.', 'We have put solar panels on the roof.'],
      ['Край селото построиха ветрогенератори.', 'They built wind turbines near the village.', 'Wind turbines were built near the village.', 'They have built wind turbines near the village.'],
      ['Атомната централа е близо до Дунав.', 'The nuclear power station is near the Danube.', 'The nuclear power plant is near the Danube.', 'The nuclear plant is close to the Danube.'],
      ['Пестете енергия, гасете лампите!', 'Save energy, turn off the lights!', 'Save energy, switch off the lights!', 'Save energy and turn off the lights!'],
      ['Токът поскъпна с двайсет процента.', 'Electricity went up by twenty percent.', 'Electricity became twenty percent more expensive.', 'Electricity prices rose by twenty percent.', 'The price of electricity went up by twenty percent.'],
    ]),
    L('Solutions', [
      ['решение', 'solution / decision', 'solution', 'decision'],
      ['възобновяем', 'renewable'],
      ['намалявам', 'to reduce / to decrease', 'to reduce', 'to decrease', 'to cut', 'to lower'],
      ['отговорност', 'responsibility'],
      ['бъдещ', 'future (adj.)', 'future', 'coming'],
      ['поколение', 'generation'],
    ], [
      ['Няма лесно решение.', 'There is no easy solution.', 'There is no simple solution.', 'There is no easy answer.'],
      ['Възобновяемите източници са бъдещето.', 'Renewable sources are the future.', 'Renewables are the future.', 'Renewable energy sources are the future.'],
      ['Трябва да намалим потреблението.', 'We must reduce consumption.', 'We have to reduce consumption.', 'We need to reduce consumption.', 'We must cut consumption.', 'We need to cut consumption.'],
      ['Това е обща отговорност.', 'This is a shared responsibility.', 'It is a shared responsibility.', 'This is a common responsibility.', "It is everyone's responsibility."],
      ['Дължим го на бъдещите поколения.', 'We owe it to future generations.', 'We owe it to the generations to come.'],
      ['Всяко поколение има своите проблеми.', 'Every generation has its own problems.', 'Each generation has its own problems.'],
    ]),
  ], { title: 'Панелите на покрива', lines: [
    ['Борис', 'Видях, че сте сложили слънчеви панели. Струваше ли си?', 'I saw that you have put up solar panels. Was it worth it?'],
    ['Ивана', 'Още е рано, но сметката за ток падна наполовина.', 'It is still early, but the electricity bill has dropped by half.'],
    ['Борис', 'Наполовина! А колко струваха?', 'By half! And how much did they cost?'],
    ['Ивана', 'Доста. Но общината даде част от парите.', 'Quite a lot. But the municipality paid part of the money.'],
    ['Борис', 'Не знаех, че има такава програма.', 'I did not know there was such a programme.'],
    ['Ивана', 'Има, но малко хора знаят. Трябва да подадеш документи до края на месеца.', 'There is, but few people know. You have to submit the documents by the end of the month.'],
    ['Борис', 'А зимата, когато няма слънце?', 'And in winter, when there is no sun?'],
    ['Ивана', 'Тогава плащаме като всички. Но лятото си е наше.', 'Then we pay like everyone else. But the summer is ours.'],
  ], q: [['What has happened to Ivana\'s electricity bill?', ['It has dropped by half', 'It has doubled', 'It has not changed']], ['Who paid part of the cost?', ['The municipality', 'The neighbours', 'The electricity company']], ['What is the deadline for the documents?', ['The end of the month', 'Next year', 'Next week']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>While doing: -йки</h3>
    <p>The form in <b>-йки</b> means “while doing”: <b>четейки</b> (while reading), <b>гледайки</b> (watching), <b>мислейки</b> (thinking). It belongs to writing and careful speech: <b>Работейки в чужбина, той пращаше пари вкъщи.</b></p>
    <h3>I miss: липсва ми</h3>
    <p>“Missing” is turned round, like “liking”: <b>Липсва ми родината.</b> = I miss my homeland (literally “the homeland is missing to me”). <b>Липсваш ми.</b> = I miss you.</p>
    <h3>Adjectives as nouns</h3>
    <p>With “the”, an adjective can stand for people: <b>богатите</b> = the rich, <b>бедните</b> = the poor, <b>младите</b> = the young.</p>`, [
    L('Inequality', [
      ['неравенство', 'inequality'],
      ['бедност', 'poverty'],
      ['богат', 'rich / wealthy', 'rich', 'wealthy'],
      ['беден', 'poor'],
      ['доход', 'income'],
      ['пропаст', 'gap / chasm / abyss', 'gap', 'chasm', 'abyss'],
    ], [
      ['Неравенството в страната расте.', 'Inequality in the country is growing.', 'Inequality in the country is increasing.', 'Inequality is growing in the country.', 'Inequality in the country is rising.'],
      ['Много пенсионери живеят в бедност.', 'Many pensioners live in poverty.', 'A lot of pensioners live in poverty.', 'Many retired people live in poverty.'],
      ['Богатите стават по-богати.', 'The rich are getting richer.', 'The rich get richer.'],
      ['Бедните региони имат нужда от инвестиции.', 'The poor regions need investment.', 'Poor regions need investment.', 'The poorer regions need investment.'],
      ['Средният доход е нисък.', 'The average income is low.', 'Average income is low.'],
      ['Пропастта между града и селото е голяма.', 'The gap between town and village is big.', 'The gap between the city and the countryside is large.', 'The gap between the town and the village is big.', 'The gap between town and country is wide.'],
    ]),
    L('Migration', [
      ['емигрант', 'emigrant'],
      ['имигрант', 'immigrant'],
      ['бежанец', 'refugee'],
      ['емигрирам', 'to emigrate', 'I emigrate', 'emigrate'],
      ['родина', 'homeland / home country', 'homeland', 'home country', 'motherland'],
      ['интеграция', 'integration'],
    ], [
      ['Над два милиона българи живеят в чужбина.', 'Over two million Bulgarians live abroad.', 'More than two million Bulgarians live abroad.'],
      ['Брат ми емигрира в Канада преди десет години.', 'My brother emigrated to Canada ten years ago.'],
      ['Бежанците бягат от войната.', 'The refugees are fleeing the war.', 'Refugees flee from war.', 'The refugees are running away from the war.', 'Refugees are fleeing the war.'],
      ['Имигрантите работят в строителството.', 'The immigrants work in construction.', 'Immigrants work in construction.', 'Immigrants work in the building industry.'],
      ['Все пак родината ми липсва.', 'Still, I miss my homeland.', 'All the same, I miss my home country.', 'Still, I miss my country.', 'Even so, I miss my homeland.'],
      ['Интеграцията отнема време.', 'Integration takes time.'],
    ]),
    L('Generations', [
      ['възрастен', 'elderly / adult', 'elderly', 'adult', 'grown-up', 'old'],
      ['младеж', 'young man / youth', 'young man', 'youth', 'young person'],
      ['пенсионер', 'pensioner / retiree', 'pensioner', 'retiree', 'retired person'],
      ['разбиране', 'understanding'],
      ['уважение', 'respect'],
      ['конфликт', 'conflict'],
    ], [
      ['Възрастните хора често са самотни.', 'Elderly people are often lonely.', 'Old people are often lonely.', 'The elderly are often lonely.'],
      ['Младежите прекарват много време онлайн.', 'Young people spend a lot of time online.', 'Young people spend much time online.', 'Youngsters spend a lot of time online.'],
      ['Пенсионерите се събират в парка всеки ден.', 'The pensioners gather in the park every day.', 'Pensioners meet in the park every day.', 'The retirees meet in the park every day.', 'The pensioners meet in the park every day.'],
      ['Между поколенията липсва разбиране.', 'There is a lack of understanding between the generations.', 'Understanding between the generations is missing.', 'There is no understanding between generations.', 'There is a lack of understanding between generations.'],
      ['Уважението трябва да е взаимно.', 'Respect should be mutual.', 'Respect has to be mutual.', 'Respect must be mutual.'],
      ['Конфликтът между баща и син е стар като света.', 'The conflict between father and son is as old as the world.', 'The conflict between father and son is as old as time.', 'The conflict between fathers and sons is as old as the world.'],
    ]),
  ], { title: 'Писмо от Канада', lines: [
    ['Баба Радка', 'Внукът ми пак писа от Канада. Казва, че му е добре.', 'My grandson wrote from Canada again. He says he is fine.'],
    ['Дядо Иван', 'Добре му е, но не се връща.', 'He is fine, but he is not coming back.'],
    ['Баба Радка', 'Тук няма работа за младите, Иване. Какво да прави?', 'There is no work here for the young, Ivan. What is he supposed to do?'],
    ['Дядо Иван', 'Знам, знам. Половината село е в чужбина.', 'I know, I know. Half the village is abroad.'],
    ['Баба Радка', 'Пише, че там всички са от различни страни и никой не пита откъде си.', 'He writes that everyone there is from different countries and nobody asks where you are from.'],
    ['Дядо Иван', 'А тук всички знаят и чия е козата.', 'And here everyone even knows whose goat it is.'],
    ['Баба Радка', 'Иска да ни вземе при него за Коледа.', 'He wants to take us to him for Christmas.'],
    ['Дядо Иван', 'На мен самолет не ми трябва. Нека той да дойде за Великден.', 'I do not need a plane. Let him come for Easter.'],
  ], q: [['Where does the grandson live?', ['In Canada', 'In Germany', 'In Sofia']], ['Why did he leave?', ['There is no work for young people', 'He married a Canadian', 'He was studying']], ['What does Grandpa Ivan want?', ['The grandson to come for Easter', 'To fly to Canada', 'To move to the city']]] }),

  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>Being something by law</h3>
    <p><b>със закон</b> = by law: <b>забранено със закон</b>. <b>имам право на</b> = I have the right to: <b>Всеки има право на защита.</b> <b>право</b> also means “law” as a subject: <b>следвам право</b> = I study law.</p>
    <h3>Two kinds of “was”</h3>
    <p>For a fact told as known, the aorist: <b>Той беше арестуван.</b> For something you only heard, the perfect: <b>Бил е арестуван.</b> = He was arrested (apparently). This “reported” form is common in the news; you will meet it fully in C1.</p>
    <h3>Two men: двама</h3>
    <p>For groups of men use <b>двама, трима, четирима</b>: <b>Арестуваха двама мъже.</b> For mixed or non-human groups use <b>два, три</b>.</p>`, [
    L('Rights', [
      ['право', 'right / law (subject)', 'right', 'law', 'entitlement'],
      ['свобода', 'freedom / liberty', 'freedom', 'liberty'],
      ['равенство', 'equality'],
      ['дискриминация', 'discrimination'],
      ['закон', 'law (an act)', 'law', 'act', 'statute'],
      ['защитавам', 'to defend / to stand up for', 'to defend', 'to stand up for', 'to protect'],
    ], [
      ['Всеки има право на образование.', 'Everyone has the right to education.', 'Everyone has a right to education.', 'Everybody has the right to education.'],
      ['Свободата на словото е основно право.', 'Freedom of speech is a basic right.', 'Freedom of speech is a fundamental right.', 'Free speech is a basic right.'],
      ['Равенството между половете още не е факт.', 'Gender equality is not yet a reality.', 'Equality between the sexes is not yet a fact.', 'Gender equality is still not a reality.', 'Gender equality is not yet a fact.'],
      ['Дискриминацията е забранена със закон.', 'Discrimination is prohibited by law.', 'Discrimination is forbidden by law.', 'Discrimination is banned by law.', 'Discrimination is illegal.'],
      ['Адвокатът защитава правата на клиента си.', 'The lawyer defends the rights of his client.', 'The lawyer protects the rights of her client.', "The lawyer defends his client's rights.", "The lawyer defends her client's rights.", 'The lawyer defends the rights of her client.'],
    ]),
    L('The courts', [
      ['съд', 'court / vessel', 'court', 'law court'],
      ['съдия', 'judge'],
      ['адвокат', 'lawyer / attorney', 'lawyer', 'attorney', 'solicitor', 'barrister'],
      ['прокурор', 'prosecutor / public prosecutor', 'prosecutor', 'public prosecutor'],
      ['присъда', 'sentence / verdict', 'sentence', 'verdict', 'judgment'],
      ['свидетел', 'witness'],
    ], [
      ['Делото ще се гледа в съда следващия месец.', 'The case will be heard in court next month.', 'The case will be tried in court next month.', 'The case will be heard next month.'],
      ['Съдията обяви присъдата.', 'The judge announced the verdict.', 'The judge pronounced the sentence.', 'The judge read out the verdict.', 'The judge announced the sentence.'],
      ['Трябва ви добър адвокат.', 'You need a good lawyer.', '~Трябва ти добър адвокат.'],
      ['Прокурорът поиска пет години затвор.', 'The prosecutor asked for five years in prison.', 'The prosecutor demanded five years in prison.', 'The prosecutor asked for a five-year prison sentence.', 'The prosecutor demanded five years in jail.'],
      ['Свидетелят не каза истината.', 'The witness did not tell the truth.', 'The witness was not telling the truth.'],
      ['Присъдата беше справедлива.', 'The sentence was fair.', 'The verdict was fair.', 'The verdict was just.', 'The sentence was just.'],
    ]),
    L('Crime', [
      ['престъпление', 'crime / offence', 'crime', 'offence', 'offense'],
      ['крадец', 'thief / burglar', 'thief', 'burglar', 'robber'],
      ['кражба', 'theft / burglary', 'theft', 'burglary', 'robbery'],
      ['арестувам', 'to arrest', 'I arrest', 'arrest'],
      ['затвор', 'prison / jail', 'prison', 'jail'],
      ['невинен', 'innocent'],
    ], [
      ['Това е тежко престъпление.', 'This is a serious crime.', 'That is a serious crime.', 'It is a serious crime.', 'This is a grave crime.'],
      ['Крадецът избяга през прозореца.', 'The thief escaped through the window.', 'The thief got away through the window.', 'The thief ran away through the window.'],
      ['Съобщих за кражбата в полицията.', 'I reported the theft to the police.', 'I reported the burglary to the police.'],
      ['Полицията арестува двама мъже.', 'The police arrested two men.', 'Police arrested two men.', 'The police have arrested two men.'],
      ['Той прекара три години в затвора.', 'He spent three years in prison.', 'He spent three years in jail.'],
      ['Всеки е невинен до доказване на противното.', 'Everyone is innocent until proven guilty.', 'Everyone is innocent until proven otherwise.', 'Everybody is innocent until proven guilty.'],
    ]),
  ], { title: 'Колелото', lines: [
    ['Калоян', 'Пак ми откраднаха колелото. Трети път тази година!', 'My bike has been stolen again. The third time this year!'],
    ['Симона', 'Съобщи ли в полицията?', 'Did you report it to the police?'],
    ['Калоян', 'Да, но полицаят само си записа номера и каза, че нищо не обещава.', 'Yes, but the policeman just wrote down the number and said he could promise nothing.'],
    ['Симона', 'Има камери на ъгъла. Може би крадецът е заснет.', 'There are cameras on the corner. Maybe the thief was filmed.'],
    ['Калоян', 'Попитах. Камерите не работят от месец.', 'I asked. The cameras have not worked for a month.'],
    ['Симона', 'Невероятно. А застраховано ли беше?', 'Unbelievable. And was it insured?'],
    ['Калоян', 'Не. Следващото ще е старо и грозно, за да не го иска никой.', 'No. The next one will be old and ugly, so that nobody wants it.'],
    ['Симона', 'Това е най-доброто решение, което съм чувала.', 'That is the best solution I have ever heard.'],
  ], q: [['What was stolen?', ['A bike', 'A car', 'A phone']], ['Why will the cameras not help?', ['They have not worked for a month', 'There are no cameras', 'The police lost the recording']], ['What will Kaloyan do next time?', ['Buy an old, ugly bike', 'Buy insurance', 'Stop cycling']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>Fell by, rose by: с</h3>
    <p>A change in numbers takes <b>с</b>: <b>Продажбите паднаха с десет процента.</b> = Sales fell by ten percent. <b>Цените се увеличиха с една трета.</b></p>
    <h3>Whoever: който</h3>
    <p><b>Който</b> at the start of a saying means “whoever”: <b>Който не рискува, не печели.</b> = Nothing ventured, nothing gained. <b>Който рано рани, две злини хвана.</b> = The early bird catches the worm.</p>
    <h3>Deal with: занимавам се с</h3>
    <p><b>Занимавам се с</b> = I deal with, I do (as a job or hobby): <b>С какво се занимаваш?</b> = What do you do?</p>`, [
    L('Business', [
      ['предприятие', 'enterprise / business / plant', 'enterprise', 'business', 'company', 'plant'],
      ['печалба', 'profit / winnings', 'profit', 'winnings'],
      ['загуба', 'loss'],
      ['инвестиция', 'investment'],
      ['конкуренция', 'competition'],
      ['продажби', 'sales (turnover)', 'sales'],
    ], [
      ['Малките предприятия са гръбнакът на икономиката.', 'Small businesses are the backbone of the economy.', 'Small enterprises are the backbone of the economy.', 'Small companies are the backbone of the economy.'],
      ['Тази година фирмата има печалба.', 'This year the company made a profit.', 'The company is making a profit this year.', 'The company has a profit this year.', 'This year the company is in profit.'],
      ['Миналата година имахме загуба.', 'Last year we made a loss.', 'Last year we had a loss.', 'We made a loss last year.'],
      ['Това е добра инвестиция.', 'This is a good investment.', 'That is a good investment.', 'It is a good investment.'],
      ['Конкуренцията е много голяма.', 'The competition is very strong.', 'Competition is very tough.', 'The competition is very tough.', 'There is a lot of competition.', 'Competition is very strong.'],
      ['Продажбите паднаха с десет процента.', 'Sales fell by ten percent.', 'Sales dropped by ten percent.', 'Sales went down by ten percent.', 'Sales fell by ten per cent.'],
    ]),
    L('Economic news', [
      ['икономика', 'economy / economics', 'economy', 'economics'],
      ['растеж', 'growth'],
      ['криза', 'crisis'],
      ['данък', 'tax'],
      ['безработен', 'unemployed / out of work', 'unemployed', 'out of work', 'jobless'],
      ['износ', 'export / exports', 'export', 'exports'],
    ], [
      ['Икономиката расте бавно.', 'The economy is growing slowly.', 'The economy grows slowly.'],
      ['Растежът тази година е два процента.', 'Growth this year is two percent.', 'This year growth is two percent.', 'Growth this year is two per cent.'],
      ['Кризата удари малкия бизнес.', 'The crisis hit small business.', 'The crisis hit small businesses.', 'The crisis has hit small businesses.', 'The crisis has hit small business.'],
      ['Данъците в България са ниски.', 'Taxes in Bulgaria are low.', 'Taxes are low in Bulgaria.'],
      ['Брат ми е безработен от половин година.', 'My brother has been unemployed for half a year.', 'My brother has been unemployed for six months.', 'My brother has been out of work for six months.', 'My brother has been out of work for half a year.'],
      ['Износът на вино се увеличи.', 'Wine exports increased.', 'Wine exports have increased.', 'The export of wine has increased.', 'Exports of wine went up.', 'Wine exports went up.'],
    ]),
    L('Starting a company', [
      ['собствен', 'own'],
      ['предприемач', 'entrepreneur'],
      ['регистрирам', 'to register', 'I register', 'register'],
      ['идея', 'idea'],
      ['счетоводител', 'accountant'],
      ['рискувам', 'to risk / to take a risk', 'to risk', 'to take a risk', 'to take risks'],
    ], [
      ['Винаги съм искал собствен бизнес.', 'I have always wanted my own business.', 'I have always wanted a business of my own.', '~Винаги съм искала собствен бизнес.'],
      ['Тя е млад и успешен предприемач.', 'She is a young and successful entrepreneur.', 'She is a young, successful entrepreneur.'],
      ['Регистрирах фирмата за един ден.', 'I registered the company in one day.', 'I registered the company in a day.', 'I registered the firm in one day.'],
      ['Идеята ти е добра, но трябват пари.', 'Your idea is good, but it needs money.', 'Your idea is good, but money is needed.', 'Your idea is good but you need money.', 'Your idea is good, but you need money.'],
      ['Счетоводителят ни се занимава с данъците.', 'Our accountant deals with the taxes.', 'Our accountant takes care of the taxes.', 'Our accountant handles the taxes.', 'Our accountant deals with taxes.'],
      ['Който не рискува, не печели.', 'Nothing ventured, nothing gained.', 'He who does not take risks does not win.', 'Who dares wins.', 'If you do not take risks, you do not win.'],
    ]),
  ], { title: 'Винарната', lines: [
    ['Борис', 'Значи наистина ще отваряш винарна?', 'So you really are going to open a winery?'],
    ['Мила', 'Да. Дядо ми имаше лозе край Мелник. Сега е мое.', 'Yes. My grandfather had a vineyard near Melnik. Now it is mine.'],
    ['Борис', 'А пари откъде?', 'And where is the money coming from?'],
    ['Мила', 'Част са спестявания, част е кредит. И има европейска програма за млади предприемачи.', 'Part is savings, part is a loan. And there is a European programme for young entrepreneurs.'],
    ['Борис', 'Конкуренцията е голяма. Има стотици винарни.', 'The competition is big. There are hundreds of wineries.'],
    ['Мила', 'Знам. Затова ще правя само местни сортове. Широка мелнишка лоза.', 'I know. That is why I will make only local varieties. Shiroka Melnishka.'],
    ['Борис', 'Износ или за България?', 'Export or for Bulgaria?'],
    ['Мила', 'Първо за туристите в Мелник. После ще видим. Който не рискува, не печели!', 'First for the tourists in Melnik. Then we will see. Nothing ventured, nothing gained!'],
  ], q: [['Where is the vineyard?', ['Near Melnik', 'Near Varna', 'Near Sofia']], ['How is Mila paying for it?', ['Savings, a loan and a European programme', 'Only savings', 'Her grandfather pays']], ['Who will she sell to first?', ['Tourists in Melnik', 'Export markets', 'Supermarkets in Sofia']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>Honestly, frankly</h3>
    <p>Set phrases soften a judgement: <b>честно казано</b> (to be honest), <b>меко казано</b> (to put it mildly), <b>както и да е</b> (anyway), <b>по мое мнение</b> (in my view).</p>
    <h3>Prefer A to B: пред</h3>
    <p><b>Предпочитам</b> + noun + <b>пред</b> + noun: <b>Предпочитам театъра пред киното.</b> = I prefer theatre to cinema.</p>
    <h3>In your own way: по своему</h3>
    <p><b>по своему</b> = in one's own way: <b>Всеки го тълкува по своему.</b> The word <b>своя, свое, свои</b> means “one's own” and always refers back to the subject.</p>`, [
    L('Reviews', [
      ['рецензия', 'review (of a book, film)', 'review', 'critique'],
      ['критик', 'critic'],
      ['оценявам', 'to rate / to assess / to appreciate', 'to rate', 'to assess', 'to evaluate', 'to judge'],
      ['посредствен', 'mediocre'],
      ['шедьовър', 'masterpiece'],
      ['режисьор', 'director (film, theatre)', 'director', 'film director'],
    ], [
      ['Прочетох рецензия за новия филм.', 'I read a review of the new film.', 'I read a review of the new movie.', 'I have read a review of the new film.'],
      ['Критиците го нарекоха шедьовър.', 'The critics called it a masterpiece.', 'Critics called it a masterpiece.'],
      ['Честно казано, романът е посредствен.', 'To be honest, the novel is mediocre.', 'Honestly, the novel is mediocre.', 'Frankly, the novel is mediocre.', 'Frankly speaking, the novel is mediocre.'],
      ['Режисьорът е млад, но талантлив.', 'The director is young but talented.', 'The director is young, but talented.'],
      ['Как бихте оценили представлението?', 'How would you rate the performance?', 'How would you assess the performance?', 'How would you rate the show?', '~Как би оценил представлението?'],
    ]),
    L('Taste', [
      ['вкус', 'taste / flavour', 'taste', 'flavour', 'flavor'],
      ['стил', 'style'],
      ['модерен', 'modern / fashionable', 'modern', 'fashionable', 'trendy'],
      ['класически', 'classical / classic', 'classical', 'classic'],
      ['оригинален', 'original'],
      ['предпочитам', 'to prefer', 'I prefer', 'prefer'],
    ], [
      ['За вкусовете не се спори.', 'There is no accounting for taste.', 'Tastes differ.', 'Each to their own.', 'There is no arguing about taste.'],
      ['Тя има много добър вкус за дрехи.', 'She has very good taste in clothes.', 'She has got very good taste in clothes.'],
      ['Предпочитам класическа музика.', 'I prefer classical music.'],
      ['Стилът му е много оригинален.', 'His style is very original.'],
      ['Модерното изкуство не ми харесва.', 'I do not like modern art.', 'I am not keen on modern art.', '=Не ми харесва модерното изкуство.'],
      ['Предпочитам старите филми пред новите.', 'I prefer old films to new ones.', 'I prefer old movies to new ones.', 'I prefer the old films to the new ones.'],
    ]),
    L('Interpretation', [
      ['смисъл', 'meaning / sense / point', 'meaning', 'sense', 'point'],
      ['символ', 'symbol'],
      ['тълкувам', 'to interpret', 'I interpret', 'interpret'],
      ['послание', 'message (of a work)', 'message'],
      ['впечатление', 'impression'],
      ['въображение', 'imagination'],
    ], [
      ['Какъв е смисълът на тази картина?', 'What is the meaning of this painting?', 'What does this painting mean?', 'What is the point of this painting?'],
      ['Морето в романа е символ на свободата.', 'The sea in the novel is a symbol of freedom.', 'In the novel, the sea is a symbol of freedom.', 'In the novel the sea symbolises freedom.', 'In the novel the sea is a symbol of freedom.'],
      ['Всеки тълкува стихотворението по своему.', 'Everyone interprets the poem in their own way.', 'Everybody interprets the poem in their own way.', 'Each person interprets the poem in their own way.', 'Everyone interprets the poem differently.'],
      ['Посланието на филма е ясно.', 'The message of the film is clear.', "The film's message is clear.", 'The message of the movie is clear.'],
      ['Изложбата ми направи силно впечатление.', 'The exhibition made a strong impression on me.', 'The exhibition impressed me a lot.', 'The exhibition made a big impression on me.', 'The exhibition really impressed me.'],
      ['Децата имат богато въображение.', 'Children have a rich imagination.', 'Children have rich imaginations.', 'Kids have a vivid imagination.', 'Children have a vivid imagination.'],
    ]),
  ], { title: 'Синият квадрат', lines: [
    ['Стефан', 'Това ли е прочутата картина? Един син квадрат на бял фон?', 'Is this the famous painting? A blue square on a white background?'],
    ['Ивана', 'Да. Критиците я нарекоха шедьовър на десетилетието.', 'Yes. The critics called it the masterpiece of the decade.'],
    ['Стефан', 'Честно казано, и аз мога да нарисувам такова нещо.', 'To be honest, I could paint something like that myself.'],
    ['Ивана', 'Но не си го нарисувал. Това е разликата.', 'But you did not paint it. That is the difference.'],
    ['Стефан', 'Добре де, какъв е смисълът?', 'All right, what is the meaning?'],
    ['Ивана', 'Художникът казва, че е морето, което е видял като дете от прозореца на болница.', 'The artist says it is the sea he saw as a child from a hospital window.'],
    ['Стефан', 'Хм. Като го знам, вече ми харесва повече.', 'Hm. Now that I know that, I like it more.'],
    ['Ивана', 'Виждаш ли? Изкуството понякога има нужда от история.', 'You see? Art sometimes needs a story.'],
  ], q: [['What does the painting show?', ['A blue square on a white background', 'A portrait', 'A red circle']], ['According to the artist, what is it?', ['The sea seen from a hospital window', 'The sky over Sofia', 'His mother\'s dress']], ['How does Stefan feel at the end?', ['He likes it more', 'He hates it', 'He wants to buy it']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>Historical facts: е бил</h3>
    <p>History books often use the perfect for facts nobody alive witnessed: <b>България е била част от Османската империя.</b> The aorist is also fine when you tell the facts as a story: <b>Българите приеха християнството през девети век.</b></p>
    <h3>Dates</h3>
    <p>Dates use ordinal numbers: <b>трети март</b> (3 March), <b>двайсет и втори септември</b>. Centuries too: <b>през деветнайсети век</b>.</p>
    <h3>Proud of: гордея се с</h3>
    <p><b>гордея се с</b> = I am proud of: <b>Гордея се с езика си.</b> <b>принадлежа на</b> = I belong to.</p>`, [
    L('The past', [
      ['история', 'history / story', 'history', 'story'],
      ['век', 'century / age', 'century', 'age'],
      ['империя', 'empire'],
      ['освобождение', 'liberation'],
      ['цар', 'tsar / king', 'tsar', 'king', 'czar'],
      ['независимост', 'independence'],
    ], [
      ['Обичам да чета книги по история.', 'I love reading history books.', 'I like reading history books.', 'I like to read history books.', 'I love to read history books.'],
      ['Църквата е построена през тринайсети век.', 'The church was built in the thirteenth century.', 'The church dates from the thirteenth century.'],
      ['Почти пет века България е била част от Османската империя.', 'For almost five centuries Bulgaria was part of the Ottoman Empire.', 'Bulgaria was part of the Ottoman Empire for almost five centuries.', 'For nearly five centuries Bulgaria was part of the Ottoman Empire.'],
      ['Трети март е денят на Освобождението.', 'The third of March is Liberation Day.', 'March the third is Liberation Day.', 'The third of March is the day of the Liberation.'],
      ['Златният век на България е при цар Симеон.', 'The Golden Age of Bulgaria was under Tsar Simeon.', "Bulgaria's Golden Age was under Tsar Simeon."],
      ['Денят на независимостта е на двайсет и втори септември.', 'Independence Day is on the twenty-second of September.', 'Independence Day is on September the twenty-second.', 'Independence Day is on September twenty-second.'],
    ]),
    L('Traditions', [
      ['обичай', 'custom / tradition', 'custom', 'tradition'],
      ['празник', 'holiday / feast / festival', 'holiday', 'feast', 'festival', 'celebration'],
      ['мартеница', 'martenitsa (red and white token for 1 March)', 'martenitsa', 'martenitza'],
      ['Коледа', 'Christmas'],
      ['Великден', 'Easter'],
      ['носия', 'folk costume / traditional dress', 'folk costume', 'traditional costume', 'traditional dress'],
    ], [
      ['На първи март си подаряваме мартеници.', 'On the first of March we give each other martenitsas.', 'On March the first we give each other martenitsas.', 'On the first of March we give one another martenitsas.'],
      ['Това е стар обичай от нашия край.', 'This is an old custom from our region.', 'It is an old custom from our region.', 'This is an old custom from our part of the country.', 'This is an old tradition from our region.'],
      ['Великден е най-големият празник в годината.', 'Easter is the biggest holiday of the year.', 'Easter is the biggest feast of the year.', 'Easter is the greatest holiday of the year.'],
      ['На Великден боядисваме яйца.', 'At Easter we paint eggs.', 'At Easter we dye eggs.', 'We paint eggs at Easter.', 'We dye eggs at Easter.'],
      ['За Коледа цялото семейство се събира.', 'At Christmas the whole family gets together.', 'At Christmas the whole family gathers.', 'For Christmas the whole family gets together.'],
      ['Баба ми още пази носията си.', 'My grandmother still keeps her folk costume.', 'My grandma still has her folk costume.', 'My grandmother still keeps her traditional costume.', 'My grandmother still has her folk costume.'],
    ]),
    L('Who we are', [
      ['идентичност', 'identity'],
      ['корени', 'roots'],
      ['националност', 'nationality'],
      ['принадлежа', 'to belong', 'I belong', 'belong'],
      ['гордея се', 'to be proud', 'I am proud', 'to take pride'],
      ['чувство', 'feeling / sense', 'feeling', 'sense', 'emotion'],
    ], [
      ['Корените ми са от Родопите.', 'My roots are in the Rhodopes.', 'My roots are from the Rhodopes.', 'My family comes from the Rhodopes.'],
      ['Гордея се с езика си.', 'I am proud of my language.'],
      ['Чувствам, че принадлежа и на двете култури.', 'I feel that I belong to both cultures.', 'I feel I belong to both cultures.'],
      ['Езикът е важна част от идентичността.', 'Language is an important part of identity.', 'Language is an important part of our identity.', 'Language is an important part of one\'s identity.'],
      ['Каква националност сте?', 'What nationality are you?', '~Каква националност си?'],
      ['Чувството за хумор е национална черта.', 'A sense of humour is a national trait.', 'A sense of humor is a national trait.', 'The sense of humour is a national trait.'],
    ]),
  ], { title: 'Мартениците', lines: [
    ['Ема', 'Защо всички носят червено-бели конци на ръката?', 'Why is everyone wearing red and white threads on their wrists?'],
    ['Калоян', 'Това са мартеници. На първи март си ги подаряваме за здраве.', 'Those are martenitsas. On the first of March we give them to each other for good health.'],
    ['Ема', 'И докога се носят?', 'And until when are they worn?'],
    ['Калоян', 'Докато видиш щъркел или цъфнало дърво. Тогава я окачваш на клон.', 'Until you see a stork or a tree in blossom. Then you hang it on a branch.'],
    ['Ема', 'А ако не видя щъркел?', 'And if I do not see a stork?'],
    ['Калоян', 'Тогава до края на март. Но в София щъркели няма много.', 'Then until the end of March. But there are not many storks in Sofia.'],
    ['Ема', 'Красив обичай. В Англия нямаме нищо подобно.', 'A beautiful custom. In England we have nothing like it.'],
    ['Калоян', 'Ето, вземи. Сега и ти си малко българка.', 'Here, take this. Now you are a little bit Bulgarian too.'],
  ], q: [['When are martenitsas given?', ['On the first of March', 'At Christmas', 'At Easter']], ['When do you take one off?', ['When you see a stork or a blossoming tree', 'After one week', 'On your birthday']], ['What does Kaloyan do at the end?', ['He gives Emma a martenitsa', 'He takes a photo', 'He buys a ticket']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>On the one hand…</h3>
    <p><b>от една страна… от друга страна…</b> = on the one hand… on the other… <b>въпреки това</b> = nevertheless, <b>освен това</b> = besides, <b>следователно</b> = therefore.</p>
    <h3>Doubt and certainty</h3>
    <p><b>Сигурен съм, че…</b> = I am sure that… <b>Съмнявам се, че…</b> = I doubt that… <b>Може и да греша, но…</b> = I may be wrong, but…</p>
    <h3>Let us: да</h3>
    <p><b>Да</b> + a “we” form makes a suggestion: <b>Да се срещнем по средата.</b> = Let us meet halfway. <b>Хайде да</b> is more casual: <b>Хайде да спрем.</b></p>`, [
    L('Making an argument', [
      ['аргумент', 'argument (reason) / point', 'argument', 'point', 'reason'],
      ['факт', 'fact'],
      ['доказателство', 'proof / evidence', 'proof', 'evidence'],
      ['твърдя', 'to claim / to maintain', 'to claim', 'to maintain', 'to assert'],
      ['убеден', 'convinced / sure', 'convinced', 'sure', 'certain'],
      ['логичен', 'logical'],
    ], [
      ['Това е силен аргумент.', 'That is a strong argument.', 'This is a strong argument.', 'That is a good point.', 'That is a strong point.'],
      ['Фактите говорят сами за себе си.', 'The facts speak for themselves.'],
      ['Имате ли доказателства?', 'Do you have proof?', 'Do you have any evidence?', 'Have you got any proof?', 'Do you have evidence?', 'Do you have any proof?'],
      ['Той твърди, че е невинен.', 'He claims that he is innocent.', 'He claims he is innocent.', 'He maintains that he is innocent.', 'He insists he is innocent.'],
      ['Убеден съм, че грешиш.', 'I am convinced that you are wrong.', 'I am sure you are wrong.', 'I am convinced you are wrong.', '~Убедена съм, че грешиш.'],
      ['Звучи логично.', 'It sounds logical.', 'That sounds logical.', 'That makes sense.'],
    ]),
    L('Disagreeing', [
      ['напротив', 'on the contrary', 'quite the opposite'],
      ['възразявам', 'to object', 'I object', 'object'],
      ['греша', 'to be wrong / to make a mistake', 'to be wrong', 'to make a mistake', 'to err'],
      ['съмнявам се', 'to doubt', 'I doubt', 'doubt'],
      ['противоречие', 'contradiction'],
      ['абсурден', 'absurd / ridiculous', 'absurd', 'ridiculous'],
    ], [
      ['Напротив, аз мисля, че е полезно.', 'On the contrary, I think it is useful.', 'On the contrary, I think that it is useful.', 'Quite the opposite, I think it is useful.'],
      ['Възразявам!', 'I object!', 'Objection!'],
      ['Може да греша, но не мисля така.', 'I may be wrong, but I do not think so.', 'I might be wrong, but I do not think so.', 'Maybe I am wrong, but I do not think so.'],
      ['Съмнявам се, че ще стане.', 'I doubt that it will happen.', 'I doubt it will happen.', 'I doubt it will work.', 'I doubt that it will work.'],
      ['В думите ти има противоречие.', 'There is a contradiction in your words.', 'There is a contradiction in what you say.', 'What you are saying is contradictory.'],
      ['Това е абсурдно!', 'That is absurd!', 'This is absurd!', 'It is absurd!', 'That is ridiculous!'],
    ]),
    L('Compromise', [
      ['компромис', 'compromise'],
      ['отстъпвам', 'to give way / to concede', 'to give way', 'to concede', 'to back down', 'to give in'],
      ['договарям се', 'to agree / to come to terms', 'to agree', 'to come to terms', 'to make a deal'],
      ['среда', 'middle / environment / surroundings', 'middle', 'environment', 'surroundings'],
      ['взаимен', 'mutual'],
      ['предлагам', 'to suggest / to offer / to propose', 'to suggest', 'to offer', 'to propose'],
    ], [
      ['Трябва да намерим компромис.', 'We have to find a compromise.', 'We need to find a compromise.', 'We must find a compromise.'],
      ['Никой не иска да отстъпи.', 'Nobody wants to give way.', 'No one wants to back down.', 'Nobody wants to give in.', 'Nobody wants to back down.', 'No one wants to give in.'],
      ['Договорихме се за цената.', 'We agreed on the price.', 'We have agreed on the price.', 'We came to an agreement on the price.'],
      ['Да се срещнем по средата.', "Let's meet in the middle.", "Let's meet halfway.", "Let's compromise."],
      ['Решението е от взаимен интерес.', 'The decision is in our mutual interest.', 'The solution is of mutual interest.', 'The decision is of mutual interest.', 'The solution is in our mutual interest.'],
      ['Какво предлагаш?', 'What do you suggest?', 'What do you propose?', 'What are you suggesting?', '~Какво предлагате?'],
    ]),
  ], { title: 'Колите в центъра', lines: [
    ['Водещият', 'Днес обсъждаме дали колите трябва да бъдат забранени в центъра на града.', 'Today we are discussing whether cars should be banned from the city centre.'],
    ['Калоян', 'Фактите са ясни: въздухът в центъра е най-мръсен в цялата страна.', 'The facts are clear: the air in the centre is the dirtiest in the whole country.'],
    ['Симона', 'От една страна, прав сте. От друга, хората трябва да стигат до работа.', 'On the one hand, you are right. On the other, people need to get to work.'],
    ['Калоян', 'Затова предлагаме повече автобуси и безплатно метро.', 'That is why we are proposing more buses and a free metro.'],
    ['Симона', 'А кой ще плати? Съмнявам се, че общината има пари.', 'And who will pay? I doubt that the municipality has the money.'],
    ['Калоян', 'Част от парите ще дойдат от таксите за паркиране.', 'Part of the money will come from parking fees.'],
    ['Симона', 'Тогава предлагам компромис: забрана само през уикенда, като опит.', 'Then I suggest a compromise: a ban only at the weekend, as a trial.'],
    ['Водещият', 'Звучи логично. Да видим какво мислят зрителите.', 'That sounds reasonable. Let us see what the viewers think.'],
  ], q: [['What is the debate about?', ['Banning cars from the city centre', 'Building a new metro line', 'Raising taxes']], ['Where will part of the money come from?', ['Parking fees', 'The government', 'Ticket sales']], ['What compromise does Simona suggest?', ['A ban only at weekends', 'A ban only in summer', 'No ban at all']]] }),
);
Object.assign(C.gloss, {
  'позицията': 'the position', 'ръководител': 'leader / manager / head', 'екип': 'team', 'кандидатите': 'the candidates',
  'владеят': '(they) master / speak (a language)', 'езика': 'the language', 'назначи': '(it) appointed / hired', 'служители': 'employees / staff',
  'изпратете': 'send!', 'изисквания': 'requirements', 'получи': '(he, she) got / received', 'поискам': '(I) ask for', 'шефа': 'the boss',
  'цени': '(he, she) values / prices', 'продуктивността': 'the productivity', 'повишава': '(it) rises (се повишава)',
  'съглася': '(I) agree (ще се съглася)', 'при': 'at / with / under (при условие че = on condition that)', 'условие': 'condition',
  'получа': '(I) get (да получа)', 'уволниха': '(they) fired', 'предупреждение': 'warning', 'въпреки': 'despite / in spite of', 'риска': 'the risk',
  'реши': '(he, she) decided', 'собствена': 'own', 'безработицата': 'the unemployment', 'сред': 'among', 'младите': 'the young',
  'съжалих': '(I) regretted', 'напуснах': '(I) left / quit', 'професията': 'the profession', 'заглавието': 'the headline', 'първа': 'first',
  'страница': 'page', 'източници': 'sources', 'министърът': 'the minister', 'подаде': '(he, she) submit / hand in (подаде оставка = resign)',
  'оставка': 'resignation', 'предаването': 'the programme', 'вечерта': 'in the evening', 'репортажът': 'the report', 'заснет': 'filmed',
  'родопите': 'the Rhodopes (mountains)', 'водещата': 'the presenter (woman)', 'популярна': 'popular', 'публикацията': 'the post',
  'събра': '(it) gathered / got', 'харесвания': 'likes', 'коментарите': 'the comments', 'последователи': 'followers',
  'сподели': '(he, she) shared / share!', 'снимката': 'the photo', 'приятелите': 'the friends', 'фалшива': 'fake',
  'новина': 'piece of news / news story', 'споделяй': 'share!', 'последното': 'the latest / the last', 'хората': 'the people',
  'недоволни': 'dissatisfied / unhappy', 'попълнете': 'fill in!', 'анкетата': 'the questionnaire', 'доверието': 'the trust', 'медиите': 'the media',
  'намалява': '(it) falls / decreases', 'мнозинството': 'the majority', 'против': 'against', 'новия': 'the new', 'критикуваш': '(you) criticise',
  'изследването': 'the research', 'учените': 'the scientists', 'откриха': '(they) discovered', 'вид': 'species / kind / look',
  'пеперуда': 'butterfly', 'века': 'the century / centuries', 'докажем': '(we) prove', 'експериментът': 'the experiment', 'успя': '(it) succeeded',
  'резултатите': 'the results', 'бъдат': 'be (ще бъдат = will be)', 'публикувани': 'published', 'март': 'March', 'нормалното': 'the normal',
  'зависи': '(it) depends', 'ръста': 'the height', 'движението': 'the exercise / the movement', 'важно': 'important', 'възраст': 'age',
  'сънят': 'the sleep', 'най-доброто': 'the best', 'витамини': 'vitamins', 'отслабнах': '(I) lost weight', 'килограма': 'kilos (after a number)',
  'закараха': '(they) drove / took', 'случай': 'case', 'здравна': 'health (adj.)', 'личният': 'the personal (личният лекар = the GP)',
  'кардиолог': 'cardiologist', 'чакалнята': 'the waiting room', 'пълна': 'full', 'спешното': 'the emergency (adj.)',
  'отделение': 'department / ward', 'чака': '(he, she) waits (се чака = people wait)', 'часове': 'hours', 'климатът': 'the climate',
  'променя': '(it) changes (се променя)', 'по-бързо': 'faster', 'очакваното': 'what was expected', 'глобалното': 'the global',
  'засяга': '(it) affects', 'тежка': 'heavy / severe', 'наводнението': 'the flood', 'унищожи': '(it) destroyed', 'стотици': 'hundreds',
  'къщи': 'houses', 'намалим': '(we) reduce', 'емисиите': 'the emissions', 'ледниците': 'the glaciers', 'алпите': 'the Alps',
  'топят': '(they) melt (се топят)', 'произвежда': '(it) produces', 'сложихме': '(we) put', 'слънчеви': 'solar', 'панели': 'panels',
  'покрива': 'the roof', 'край': 'near / by / end', 'построиха': '(they) built', 'ветрогенератори': 'wind turbines', 'атомната': 'the nuclear',
  'пестете': 'save!', 'гасете': 'switch off!', 'лампите': 'the lights / the lamps', 'поскъпна': '(it) became more expensive',
  'възобновяемите': 'the renewable', 'потреблението': 'the consumption', 'обща': 'common / shared', 'дължим': '(we) owe',
  'бъдещите': 'the future (adj.)', 'поколения': 'generations', 'всяко': 'every / each (n.)', 'своите': 'its own / their own', 'проблеми': 'problems',
  'неравенството': 'the inequality', 'страната': 'the country', 'расте': '(it) grows', 'пенсионери': 'pensioners', 'богатите': 'the rich',
  'стават': '(they) become', 'по-богати': 'richer', 'бедните': 'the poor', 'региони': 'regions', 'нужда': 'need (имат нужда от = need)',
  'инвестиции': 'investments / investment', 'средният': 'the average', 'пропастта': 'the gap', 'между': 'between', 'голяма': 'big / large',
  'над': 'over / above', 'милиона': 'million (after a number)', 'българи': 'Bulgarians', 'емигрира': '(he, she) emigrated', 'канада': 'Canada',
  'бежанците': 'the refugees', 'бягат': '(they) run / flee', 'имигрантите': 'the immigrants', 'строителството': 'construction',
  'все': 'still / always (все пак = still, all the same)', 'родината': 'the homeland', 'липсва': '(it) is missing (ми липсва = I miss)',
  'интеграцията': 'the integration', 'отнема': '(it) takes (time)', 'възрастните': 'the elderly', 'често': 'often', 'самотни': 'lonely',
  'младежите': 'the young people', 'прекарват': '(they) spend (time)', 'пенсионерите': 'the pensioners', 'поколенията': 'the generations',
  'уважението': 'the respect', 'взаимно': 'mutual', 'конфликтът': 'the conflict', 'образование': 'education', 'свободата': 'the freedom',
  'словото': 'the word / speech', 'основно': 'basic / fundamental', 'равенството': 'the equality', 'половете': 'the sexes',
  'дискриминацията': 'the discrimination', 'забранена': 'forbidden / banned', 'със': 'with / by (before с, з)', 'адвокатът': 'the lawyer',
  'защитава': '(he, she) defends', 'правата': 'the rights', 'клиента': 'the client', 'делото': 'the case (in court)',
  'гледа': '(he, she) watches (ще се гледа = will be heard)', 'съда': 'the court', 'следващия': 'the next', 'съдията': 'the judge',
  'обяви': '(he, she) announced', 'присъдата': 'the sentence / the verdict', 'прокурорът': 'the prosecutor',
  'поиска': '(he, she) asked for / demanded', 'свидетелят': 'the witness', 'каза': '(he, she) said / told', 'истината': 'the truth',
  'справедлива': 'fair / just', 'тежко': 'serious / heavy', 'крадецът': 'the thief', 'избяга': '(he, she) escaped / ran away',
  'съобщих': '(I) reported', 'кражбата': 'the theft', 'арестува': '(it) arrested', 'двама': 'two (men)', 'мъже': 'men', 'прекара': '(he, she) spent',
  'затвора': 'the prison', 'доказване': 'proving', 'противното': 'the opposite', 'малките': 'the small', 'предприятия': 'enterprises / businesses',
  'гръбнакът': 'the backbone', 'икономиката': 'the economy', 'имахме': '(we) had', 'добра': 'good', 'конкуренцията': 'the competition',
  'продажбите': 'the sales', 'паднаха': '(they) fell', 'растежът': 'the growth', 'кризата': 'the crisis', 'удари': '(it) hit', 'малкия': 'the small',
  'бизнес': 'business', 'данъците': 'the taxes', 'ниски': 'low', 'половин': 'half', 'износът': 'the export', 'вино': 'wine',
  'увеличи': '(it) increased (се увеличи)', 'успешен': 'successful', 'регистрирах': '(I) registered', 'идеята': 'the idea',
  'счетоводителят': 'the accountant', 'занимава': '(he, she) deals (се занимава с)', 'който': 'who / which / whoever', 'рискува': '(he, she) risks',
  'критиците': 'the critics', 'нарекоха': '(they) called', 'честно': 'honestly (честно казано = to be honest)', 'казано': 'said',
  'романът': 'the novel', 'режисьорът': 'the director', 'талантлив': 'talented', 'бихте': 'would (you, formal)',
  'оценили': 'rated (бихте оценили = would you rate)', 'вкусовете': 'tastes', 'спори': 'argue (не се спори = there is no arguing)',
  'класическа': 'classical', 'стилът': 'the style', 'модерното': 'the modern', 'филми': 'films', 'новите': 'the new ones', 'смисълът': 'the meaning',
  'романа': 'the novel', 'тълкува': '(he, she) interprets', 'стихотворението': 'the poem', 'своему': "in one's own way (по своему)",
  'посланието': 'the message', 'филма': 'the film', 'ясно': 'clear', 'изложбата': 'the exhibition', 'силно': 'strong / strongly', 'богато': 'rich',
  'църквата': 'the church', 'построена': 'built', 'тринайсети': 'thirteenth', 'била': 'been (f.)', 'част': 'part', 'османската': 'the Ottoman',
  'трети': 'third', 'денят': 'the day', 'освобождението': 'the Liberation', 'златният': 'the golden', 'симеон': 'Simeon (tsar)',
  'независимостта': 'the independence', 'септември': 'September', 'първи': 'first', 'подаряваме': '(we) give (as a present)',
  'мартеници': 'martenitsas', 'нашия': 'our', 'най-големият': 'the biggest', 'годината': 'the year', 'боядисваме': '(we) paint / dye',
  'събира': '(he, she) gathers (се събира = gets together)', 'пази': '(he, she) keeps', 'носията': 'the folk costume', 'корените': 'the roots',
  'гордея': '(I) am proud (гордея се)', 'чувствам': '(I) feel', 'двете': 'the two / both', 'култури': 'cultures', 'езикът': 'the language',
  'важна': 'important', 'идентичността': 'the identity', 'сте': '(you) are', 'чувството': 'the sense / the feeling', 'хумор': 'humour',
  'национална': 'national', 'черта': 'trait / line', 'фактите': 'the facts', 'говорят': '(they) speak', 'сами': 'themselves / alone',
  'себе': 'oneself (за себе си)', 'доказателства': 'proof / evidence', 'твърди': '(he, she) claims', 'грешиш': '(you) are wrong',
  'звучи': '(it) sounds', 'логично': 'logical', 'полезно': 'useful', 'така': 'so / like this / that way', 'съмнявам': '(I) doubt (съмнявам се)',
  'стане': '(it) happen (ще стане)', 'думите': 'the words', 'абсурдно': 'absurd', 'намерим': '(we) find',
  'отстъпи': '(he, she) give way (да отстъпи)', 'договорихме': '(we) agreed (се договорихме)', 'цената': 'the price',
  'срещнем': '(we) meet (да се срещнем)', 'средата': 'the middle', 'решението': 'the decision / the solution', 'интерес': 'interest',
  'предлагаш': '(you) suggest',
});
})();
