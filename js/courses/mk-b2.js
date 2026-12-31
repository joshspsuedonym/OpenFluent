// OpenFluent: Macedonian course, part 4 (CEFR B2). Adds units 31–40, each with three lessons, tips and a longer story.
// Same formats as mk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.mk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Careers', 'Applications, promotions and changing jobs', `
    <h3>Formal letters</h3>
    <p>Start with <b>Почитуван господине</b> or <b>Почитувана госпоѓо</b>, or to a company <b>Почитувани</b>. End with <b>Со почит</b> (with respect) and your name.</p>
    <h3>Adjectives from verbs</h3>
    <p>Forms in <b>-н, -т</b> describe a finished action: <b>потпишан договор</b> (a signed contract), <b>вработена жена</b>, <b>завршена работа</b>. Forms in <b>-чки</b> describe what something does: <b>работнички права</b>.</p>
    <h3>On condition that</h3>
    <p><b>под услов да</b> = on condition that: <b>Ќе ја прифатам, под услов да работам од дома.</b></p>`, [
    L('Applying', [
      ['позиција', 'position / post', 'position', 'post'],
      ['кандидат', 'candidate / applicant', 'candidate', 'applicant'],
      ['биографија', 'CV / biography', 'CV', 'résumé', 'resume', 'biography'],
      ['вештина', 'skill'],
      ['мотивационо писмо', 'cover letter', 'covering letter', 'motivation letter'],
      ['услов', 'condition / requirement', 'condition', 'requirement'],
    ], [
      ['Аплицирав за позицијата менаџер за продажба.', 'I applied for the position of sales manager.', 'I applied for the sales manager position.', 'I have applied for the post of sales manager.'],
      ['За работата се пријавија педесет кандидати.', 'Fifty candidates applied for the job.', 'Fifty applicants applied for the job.'],
      ['Испратете ни ја вашата биографија.', 'Send us your CV.', 'Please send us your CV.', 'Send us your résumé.'],
      ['Која е вашата најсилна вештина?', 'What is your strongest skill?', 'What is your best skill?'],
      ['Мотивационото писмо треба да биде кратко.', 'The cover letter should be short.', 'A cover letter should be short.'],
      ['Главниот услов е искуство од три години.', 'The main requirement is three years of experience.', 'The main condition is three years of experience.'],
    ]),
    L('Getting ahead', [
      ['унапредување', 'promotion'],
      ['покачување', 'raise / increase', 'raise', 'pay rise', 'increase'],
      ['одговорност', 'responsibility'],
      ['напредува', 'to advance / to progress', 'to advance', 'to progress', 'to get ahead'],
      ['тим', 'team'],
      ['раководител', 'head / manager', 'head', 'manager', 'supervisor'],
    ], [
      ['Конечно добив унапредување.', 'I finally got a promotion.', 'I have finally been promoted.', 'I finally got promoted.'],
      ['Ќе побарам покачување на платата.', 'I will ask for a pay rise.', 'I am going to ask for a raise.', 'I will ask for a salary increase.'],
      ['Новата позиција носи повеќе одговорност.', 'The new position brings more responsibility.', 'The new post comes with more responsibility.'],
      ['Таа брзо напредува во фирмата.', 'She is advancing quickly in the company.', 'She is getting ahead quickly in the firm.', 'She is moving up fast in the company.'],
      ['Нашиот тим е мал, но многу ефикасен.', 'Our team is small, but very efficient.', 'Our team is small but very efficient.'],
      ['Мојот раководител ме поддржува.', 'My manager supports me.', 'My boss supports me.', 'My supervisor supports me.'],
    ]),
    L('Changing jobs', [
      ['отказ', 'resignation / dismissal / notice', 'resignation', 'dismissal', 'notice'],
      ['отпушти', 'to fire / to dismiss', 'to fire', 'to dismiss', 'to lay off', 'fire'],
      ['промена', 'change'],
      ['невработен', 'unemployed', 'out of work', 'jobless'],
      ['се пензионира', 'to retire', 'retire', 'retired'],
      ['хонорарно', 'freelance / part-time', 'freelance', 'part-time', 'on a freelance basis'],
    ], [
      ['Дадов отказ по десет години.', 'I resigned after ten years.', 'I handed in my notice after ten years.', 'I quit after ten years.'],
      ['Фирмата отпушти сто работници.', 'The company laid off a hundred workers.', 'The company fired a hundred workers.', 'The company dismissed a hundred workers.'],
      ['Ми треба промена во животот.', 'I need a change in my life.', 'I need a change of life.'],
      ['Брат ми е невработен веќе една година.', 'My brother has been unemployed for a year.', 'My brother has been out of work for a year now.', 'My brother has been unemployed for a year already.'],
      ['Татко ми се пензионира минатиот месец.', 'My father retired last month.', 'My dad retired last month.'],
      ['Сега работам хонорарно како преведувач.', 'Now I work freelance as a translator.', 'I now work as a freelance translator.', 'Now I work part-time as a translator.'],
    ]),
  ], { title: 'Нова работа', lines: [
    ['Марко', 'Слушнав дека си дала отказ. Точно ли е?', 'I heard you resigned. Is it true?'],
    ['Нада', 'Точно е. Добив понуда од една странска компанија.', 'It is true. I got an offer from a foreign company.'],
    ['Марко', 'Браво! Која позиција?', 'Well done! What position?'],
    ['Нада', 'Раководител на тим од осум луѓе.', 'Head of a team of eight people.'],
    ['Марко', 'Тоа е голема одговорност. А платата?', 'That is a big responsibility. And the salary?'],
    ['Нада', 'Речиси двојно поголема. И можам два дена неделно да работам од дома.', 'Almost twice as high. And I can work from home two days a week.'],
    ['Марко', 'Што рече твојот стар шеф?', 'What did your old boss say?'],
    ['Нада', 'Ми понуди покачување, но беше доцна.', 'He offered me a raise, but it was too late.'],
  ], q: [['Why did Nada resign?', ['She got an offer from a foreign company', 'She was fired', 'She wants to retire']], ['How big is her new team?', ['Eight people', 'Two people', 'Twenty people']], ['What did her old boss offer?', ['A raise', 'A promotion', 'A new car']]] }),

  U('Media', 'The news, social networks and public opinion', `
    <h3>Reported facts</h3>
    <p>News often uses the л-form for things the reporter did not see: <b>Министерот изјавил дека…</b> = The minister reportedly stated that… The plain past (<b>изјави</b>) presents it as a fact.</p>
    <h3>According to</h3>
    <p><b>според</b> = according to: <b>според анкетата</b>, <b>според изворите</b>. <b>наводно</b> = allegedly.</p>
    <h3>The passive in news</h3>
    <p><b>биде</b> + participle: <b>Веста беше објавена вчера.</b> = The news was published yesterday. <b>Ќе биде објавено утре.</b></p>`, [
    L('The news', [
      ['извор', 'source / spring', 'source', 'spring'],
      ['информација', 'information', 'piece of information'],
      ['објави', 'to publish / to announce', 'to publish', 'to announce', 'to post'],
      ['наслов', 'headline / title', 'headline', 'title'],
      ['известува', 'to report / to inform', 'to report', 'to inform'],
      ['медиуми', 'media', 'the media'],
    ], [
      ['Од кој извор е оваа вест?', 'What is the source of this news?', 'Which source is this news from?'],
      ['Ми треба повеќе информација.', 'I need more information.'],
      ['Весникот ја објави веста на првата страница.', 'The newspaper published the story on the front page.', 'The newspaper published the news on the front page.'],
      ['Насловот не одговара на текстот.', 'The headline does not match the text.', 'The headline does not fit the article.'],
      ['Новинарите известуваат од местото на настанот.', 'Journalists are reporting from the scene.', 'The journalists are reporting from the scene of the event.'],
      ['Медиумите имаат голема моќ.', 'The media have great power.', 'The media has a lot of power.', 'The media have a lot of power.'],
    ]),
    L('Social networks', [
      ['мрежа', 'network / net', 'network', 'net'],
      ['профил', 'profile'],
      ['објава', 'post / announcement', 'post', 'announcement'],
      ['следбеник', 'follower'],
      ['сподели', 'to share', 'share', 'shared'],
      ['коментар', 'comment'],
    ], [
      ['Поминувам премногу време на социјалните мрежи.', 'I spend too much time on social media.', 'I spend too much time on social networks.'],
      ['Таа го избриша својот профил.', 'She deleted her profile.', 'She has deleted her profile.'],
      ['Неговата објава доби илјадници коментари.', 'His post got thousands of comments.', 'His post received thousands of comments.'],
      ['Има повеќе од сто илјади следбеници.', 'She has more than a hundred thousand followers.', 'He has over a hundred thousand followers.', 'He has more than a hundred thousand followers.'],
      ['Не споделувај сѐ што ќе прочиташ.', 'Do not share everything you read.', 'Do not share everything that you read.'],
    ]),
    L('Public opinion', [
      ['јавност', 'the public / publicity', 'the public', 'public', 'publicity'],
      ['анкета', 'survey / poll', 'survey', 'poll', 'questionnaire'],
      ['мнозинство', 'majority'],
      ['малцинство', 'minority'],
      ['став', 'attitude / position / stance', 'attitude', 'position', 'stance', 'view'],
      ['критикува', 'to criticise', 'to criticize', 'criticise'],
    ], [
      ['Јавноста бара одговор од владата.', 'The public is demanding an answer from the government.', 'The public demands an answer from the government.'],
      ['Според анкетата, луѓето се незадоволни.', 'According to the survey, people are dissatisfied.', 'According to the poll, people are unhappy.'],
      ['Мнозинството граѓани е против законот.', 'The majority of citizens are against the law.', 'Most citizens are against the law.'],
      ['Малцинството често нема глас.', 'The minority often has no voice.', 'Minorities often have no voice.'],
      ['Кој е вашиот став за ова прашање?', 'What is your position on this issue?', 'What is your view on this question?', 'What is your attitude to this issue?'],
      ['Опозицијата постојано ја критикува владата.', 'The opposition constantly criticises the government.', 'The opposition is always criticising the government.'],
    ]),
  ], { title: 'Лажна вест', lines: [
    ['Жана', 'Дали го виде ова? Наводно, од утре нема да има лекции во училиштата.', 'Did you see this? Supposedly, from tomorrow there will be no lessons in schools.'],
    ['Влатко', 'Каде го прочита тоа?', 'Where did you read that?'],
    ['Жана', 'На една страница на социјалните мрежи. Има илјадници споделувања.', 'On a page on social media. It has thousands of shares.'],
    ['Влатко', 'Кој е изворот? Дали некој сериозен медиум го објавил?', 'What is the source? Has a serious news outlet published it?'],
    ['Жана', 'Не знам. Профилот е нов и нема слика.', 'I do not know. The profile is new and has no picture.'],
    ['Влатко', 'Тоа е речиси сигурно лажна вест.', 'That is almost certainly fake news.'],
    ['Жана', 'Во право си. Министерството штотуку објави демант.', 'You are right. The ministry has just issued a denial.'],
    ['Влатко', 'Гледаш? Секогаш провери пред да споделиш.', 'You see? Always check before you share.'],
  ], q: [['What did the post claim?', ['There would be no school lessons', 'Schools would close for a year', 'Teachers would go on strike']], ['Why was Vlatko suspicious?', ['The source was unknown', 'The post had no comments', 'Zhana had shared it']], ['What did the ministry do?', ['It issued a denial', 'It confirmed the news', 'It closed the profile']]] }),

  U('Science and health', 'Research, healthy habits and the health system', `
    <h3>Impersonal се</h3>
    <p>Science writing often hides the person: <b>Се покажа дека…</b> = It turned out that… <b>Се смета дека…</b> = It is believed that… <b>Се препорачува…</b> = It is recommended…</p>
    <h3>The more, the better</h3>
    <p><b>колку повеќе…, толку подобро</b> = the more…, the better: <b>Колку повеќе спиеш, толку подобро се чувствуваш.</b></p>
    <h3>Prove, show</h3>
    <p><b>докажува / докаже</b> = prove; <b>покажува / покаже</b> = show. <b>Истражувањето покажа…</b> = The research showed…</p>`, [
    L('Research', [
      ['истражување', 'research / study', 'research', 'study', 'investigation'],
      ['научник', 'scientist'],
      ['откритие', 'discovery'],
      ['експеримент', 'experiment'],
      ['резултат', 'result / score', 'result', 'score', 'outcome'],
      ['докаже', 'to prove', 'prove', 'proved'],
    ], [
      ['Новото истражување покажа интересни резултати.', 'The new research showed interesting results.', 'The new study showed interesting results.'],
      ['Научниците работат на нов лек.', 'Scientists are working on a new medicine.', 'The scientists are working on a new drug.'],
      ['Тоа беше големо откритие за медицината.', 'It was a great discovery for medicine.', 'That was a big discovery for medicine.'],
      ['Експериментот траеше пет години.', 'The experiment lasted five years.', 'The experiment lasted for five years.'],
      ['Никој досега не успеал да го докаже тоа.', 'Nobody has managed to prove that so far.', 'No one has been able to prove it yet.', 'So far nobody has managed to prove it.'],
    ]),
    L('Healthy habits', [
      ['навика', 'habit'],
      ['исхрана', 'diet / nutrition', 'diet', 'nutrition'],
      ['тежина', 'weight'],
      ['ослабе', 'to lose weight', 'lose weight', 'lost weight'],
      ['дебел', 'fat / thick', 'fat', 'thick', 'overweight'],
      ['активност', 'activity'],
    ], [
      ['Пушењето е лоша навика.', 'Smoking is a bad habit.'],
      ['Здравата исхрана е многу важна.', 'A healthy diet is very important.', 'Healthy eating is very important.'],
      ['Лекарот ми рече да внимавам на тежината.', 'The doctor told me to watch my weight.', 'The doctor said I should watch my weight.'],
      ['Ослабе десет килограми за три месеци.', 'She lost ten kilos in three months.', 'He lost ten kilos in three months.', 'She lost ten kilograms in three months.'],
      ['Мачката ни е премногу дебела.', 'Our cat is too fat.', 'Our cat is far too fat.'],
      ['Децата имаат потреба од физичка активност.', 'Children need physical activity.', 'Children need exercise.'],
    ]),
    L('The health system', [
      ['болница', 'hospital'],
      ['осигурување', 'insurance'],
      ['пациент', 'patient'],
      ['медицинска сестра', 'nurse'],
      ['операција', 'operation / surgery', 'operation', 'surgery'],
      ['чекање', 'waiting', 'wait'],
    ], [
      ['Баба ми е во болница веќе една недела.', 'My grandmother has been in hospital for a week.', 'My grandma has been in the hospital for a week now.'],
      ['Имате ли здравствено осигурување?', 'Do you have health insurance?', 'Have you got health insurance?'],
      ['Пациентите чекаат со часови.', 'Patients wait for hours.', 'The patients are waiting for hours.'],
      ['Медицинските сестри работат и ноќе.', 'Nurses work at night too.', 'The nurses also work at night.', 'Nurses also work nights.'],
      ['Операцијата помина добро.', 'The operation went well.', 'The surgery went well.'],
      ['Листата на чекање е долга шест месеци.', 'The waiting list is six months long.', 'The waiting list is six months.'],
    ]),
  ], { title: 'Новата диета', lines: [
    ['Сашо', 'Од понеделник почнувам со нова диета.', 'From Monday I am starting a new diet.'],
    ['Мира', 'Пак? Која е овојпат?', 'Again? Which one is it this time?'],
    ['Сашо', 'Јадам само до шест часот навечер. Наводно, научниците докажале дека помага.', 'I only eat until six in the evening. Apparently scientists have proved that it helps.'],
    ['Мира', 'Кои научници? Каде го прочита тоа?', 'Which scientists? Where did you read that?'],
    ['Сашо', 'На интернет. Имаше и резултати од истражување.', 'On the internet. There were also results from a study.'],
    ['Мира', 'Мојот лекар вели дека најважни се навиките, а не чудата.', 'My doctor says that habits matter most, not miracles.'],
    ['Сашо', 'Што значи тоа?', 'What does that mean?'],
    ['Мира', 'Јади помалку шеќер, оди пешки и спиј доволно. Ќе ослабеш.', 'Eat less sugar, walk and get enough sleep. You will lose weight.'],
  ], q: [["What is Sasho's new diet?", ['Eating only until six in the evening', 'Eating no meat', 'Eating only fruit']], ['Where did he read about it?', ['On the internet', 'In a book', 'From his doctor']], ["What matters most, according to Mira's doctor?", ['Habits', 'Miracle diets', 'Medicines']]] }),

  U('Climate and energy', 'Climate change, energy and solutions', `
    <h3>More and more</h3>
    <p><b>сѐ повеќе</b> = more and more, <b>сѐ потопло</b> = warmer and warmer, <b>сѐ помалку</b> = less and less: <b>Зимите се сѐ потопли.</b></p>
    <h3>Must be done</h3>
    <p><b>треба да се</b> + verb: <b>Треба да се намали загадувањето.</b> = Pollution must be reduced. <b>мора да се</b> is stronger.</p>
    <h3>Instead of</h3>
    <p><b>наместо</b> = instead of: <b>наместо јаглен, сонце и ветер</b>. <b>наместо да</b> + verb: <b>наместо да возиме, одиме пешки</b>.</p>`, [
    L('The climate', [
      ['клима', 'climate / air conditioning', 'climate', 'air conditioning'],
      ['затоплување', 'warming', 'global warming'],
      ['суша', 'drought'],
      ['поплава', 'flood'],
      ['степен', 'degree'],
      ['катастрофа', 'disaster / catastrophe', 'disaster', 'catastrophe'],
    ], [
      ['Климата се менува побрзо од очекуваното.', 'The climate is changing faster than expected.'],
      ['Глобалното затоплување е реален проблем.', 'Global warming is a real problem.'],
      ['Сушата го уништи житото во целата област.', 'The drought destroyed the grain in the whole region.', 'The drought ruined the wheat across the whole region.'],
      ['По поплавата многу семејства останаа без дом.', 'After the flood many families were left homeless.', 'After the flood many families were left without a home.'],
      ['Вчера беше четириесет степени.', 'Yesterday it was forty degrees.', 'It was forty degrees yesterday.'],
      ['Пожарите беа вистинска катастрофа.', 'The fires were a real disaster.', 'The fires were a real catastrophe.', 'The wildfires were a real disaster.'],
    ]),
    L('Energy', [
      ['енергија', 'energy'],
      ['обновлив', 'renewable'],
      ['соларен', 'solar'],
      ['јаглен', 'coal'],
      ['гас', 'gas'],
      ['потрошувачка', 'consumption', 'use'],
    ], [
      ['Ни треба повеќе обновлива енергија.', 'We need more renewable energy.'],
      ['На покривот ставивме соларни панели.', 'We put solar panels on the roof.', 'We installed solar panels on the roof.'],
      ['Термоелектраната во Битола работи на јаглен.', 'The power plant in Bitola runs on coal.', 'The power station in Bitola burns coal.'],
      ['Цената на гасот повторно порасна.', 'The price of gas has gone up again.', 'The gas price has risen again.', 'Gas prices went up again.'],
      ['Потрошувачката на струја е најголема во зима.', 'Electricity consumption is highest in winter.', 'Power consumption is highest in winter.'],
    ]),
    L('Solutions', [
      ['намали', 'to reduce / to cut', 'to reduce', 'to cut', 'to lower', 'reduce'],
      ['заштити', 'to protect', 'protect'],
      ['одржлив', 'sustainable'],
      ['мерка', 'measure / step', 'measure', 'step'],
      ['емисија', 'emission / broadcast', 'emission', 'broadcast', 'programme'],
      ['превоз', 'transport / transportation', 'transport', 'transportation'],
    ], [
      ['Мора да ја намалиме потрошувачката на пластика.', 'We must reduce our use of plastic.', 'We have to cut our plastic consumption.', 'We must reduce plastic consumption.'],
      ['Треба да ги заштитиме шумите.', 'We need to protect the forests.', 'We should protect the forests.'],
      ['Градот бара одржливи решенија.', 'The city is looking for sustainable solutions.', 'The city wants sustainable solutions.'],
      ['Владата воведе нови мерки против загадувањето.', 'The government introduced new measures against pollution.', 'The government has introduced new anti-pollution measures.'],
      ['Емисиите на штетни гасови мора да се намалат.', 'Emissions of harmful gases must be reduced.', 'Harmful gas emissions must be cut.'],
      ['Јавниот превоз во Скопје треба да биде подобар.', 'Public transport in Skopje needs to be better.', 'Public transport in Skopje should be better.'],
    ]),
  ], { title: 'Студена зима', lines: [
    ['Татко', 'Сметката за струја оваа зима е двојно поголема.', 'The electricity bill this winter is twice as high.'],
    ['Ќерка', 'Затоа што грееме цел ден на струја.', 'Because we heat with electricity all day.'],
    ['Татко', 'Што да правиме? Со дрва е уште полошо за воздухот.', 'What can we do? Wood is even worse for the air.'],
    ['Ќерка', 'Можеме да ставиме подобра изолација на ѕидовите.', 'We could put better insulation on the walls.'],
    ['Татко', 'Тоа чини многу пари.', 'That costs a lot of money.'],
    ['Ќерка', 'Општината дава субвенции за изолација и соларни панели.', 'The municipality gives subsidies for insulation and solar panels.'],
    ['Татко', 'Навистина? Тогаш ќе заштедиме и пари и енергија.', 'Really? Then we will save both money and energy.'],
    ['Ќерка', 'И ќе дишеме почист воздух!', 'And we will breathe cleaner air!'],
  ], q: [['Why is the electricity bill so high?', ['They heat with electricity all day', 'Prices tripled', 'The meter is broken']], ['What does the daughter suggest?', ['Better insulation', 'Heating with wood', 'Moving house']], ['Who gives subsidies?', ['The municipality', 'The electricity company', 'The school']]] }),

  U('Society', 'Inequality, migration and generations', `
    <h3>Whoever, whatever</h3>
    <p><b>кој и да е</b> = whoever it is, <b>што и да прави</b> = whatever he does, <b>каде и да одиш</b> = wherever you go.</p>
    <h3>While, whereas</h3>
    <p><b>додека</b> = while: <b>Додека едни заработуваат милиони, други немаат за леб.</b> <b>а</b> also contrasts: <b>Тие се богати, а ние не.</b></p>
    <h3>Leaving the country</h3>
    <p><b>се иселува</b> = to emigrate, <b>се враќа</b> = to come back. <b>Многу млади се иселуваат.</b> = Many young people are emigrating.</p>`, [
    L('Inequality', [
      ['нееднаквост', 'inequality'],
      ['сиромаштија', 'poverty'],
      ['богат', 'rich / wealthy', 'rich', 'wealthy'],
      ['сиромашен', 'poor'],
      ['класа', 'class'],
      ['јаз', 'gap'],
    ], [
      ['Нееднаквоста во општеството расте.', 'Inequality in society is growing.', 'Social inequality is growing.', 'Inequality in society is rising.'],
      ['Многу семејства живеат во сиромаштија.', 'Many families live in poverty.'],
      ['Богатите стануваат сѐ побогати.', 'The rich are getting richer and richer.', 'The rich keep getting richer.'],
      ['Тој потекнува од сиромашно семејство.', 'He comes from a poor family.'],
      ['Средната класа исчезнува.', 'The middle class is disappearing.', 'The middle class is vanishing.'],
      ['Јазот меѓу богатите и сиромашните е огромен.', 'The gap between the rich and the poor is huge.', 'The gap between rich and poor is enormous.', 'The gap between rich and poor is huge.'],
    ]),
    L('Migration', [
      ['се иселува', 'to emigrate', 'emigrate', 'to move abroad'],
      ['странец', 'foreigner'],
      ['бегалец', 'refugee'],
      ['дијаспора', 'diaspora', 'expatriate community'],
      ['државјанство', 'citizenship / nationality', 'citizenship', 'nationality'],
      ['интеграција', 'integration'],
    ], [
      ['Секоја година илјадници млади се иселуваат.', 'Every year thousands of young people emigrate.', 'Thousands of young people emigrate every year.'],
      ['Тој е странец, но зборува одлично македонски.', 'He is a foreigner, but he speaks excellent Macedonian.', 'He is a foreigner, but he speaks Macedonian perfectly.'],
      ['Илјадници бегалци поминаа низ Македонија.', 'Thousands of refugees passed through Macedonia.'],
      ['Македонската дијаспора во Австралија е голема.', 'The Macedonian diaspora in Australia is large.', 'The Macedonian community in Australia is big.'],
      ['Доби германско државјанство.', 'He got German citizenship.', 'She got German citizenship.', 'He was granted German citizenship.'],
      ['Јазикот е клучен за интеграција.', 'Language is key to integration.', 'Language is crucial for integration.'],
    ]),
    L('Generations', [
      ['генерација', 'generation'],
      ['младина', 'youth / young people', 'youth', 'young people'],
      ['постар', 'older / elderly', 'older', 'elderly', 'elder'],
      ['традиционален', 'traditional'],
      ['разлика', 'difference'],
      ['пензионер', 'pensioner / retired person', 'pensioner', 'retiree', 'retired person'],
    ], [
      ['Секоја генерација има свои проблеми.', 'Every generation has its own problems.'],
      ['Младината денес е многу поинаква.', 'Young people today are very different.', 'The youth of today is very different.', 'Young people are very different today.'],
      ['Постарите луѓе не веруваат во интернет.', 'Older people do not trust the internet.', 'Elderly people do not trust the internet.'],
      ['Моите родители се многу традиционални.', 'My parents are very traditional.'],
      ['Разликата во годините не е важна.', 'The age difference does not matter.', 'The age difference is not important.'],
      ['Пензионерите се собираат во паркот секое утро.', 'The pensioners gather in the park every morning.', 'Retired people meet in the park every morning.'],
    ]),
  ], { title: 'Да заминам или да останам?', lines: [
    ['Ангела', 'Мамо, добив работа во Виена.', 'Mum, I got a job in Vienna.'],
    ['Мајка', 'Во Виена? И ти ли ќе се иселиш како брат ти?', 'In Vienna? Are you going to emigrate too, like your brother?'],
    ['Ангела', 'Тука платата е триста евра. Таму е три илјади.', 'Here the salary is three hundred euros. There it is three thousand.'],
    ['Мајка', 'Парите не се сѐ. Тука ти се семејството и пријателите.', 'Money is not everything. Your family and friends are here.'],
    ['Ангела', 'Знам, мамо. Но мојата генерација нема многу шанси тука.', 'I know, Mum. But my generation does not have many chances here.'],
    ['Мајка', 'Кога јас бев млада, сите сонувавме да останеме.', 'When I was young, we all dreamed of staying.'],
    ['Ангела', 'Ќе доаѓам за секој празник. И ќе се вратам еден ден.', 'I will come for every holiday. And I will come back one day.'],
    ['Мајка', 'Сите така велат, ќерко.', 'Everyone says that, my daughter.'],
  ], q: [['Where did Angela get a job?', ['In Vienna', 'In Skopje', 'In Australia']], ['Who has already emigrated?', ['Her brother', 'Her mother', 'Her friend']], ['What does Angela promise?', ['To come for every holiday', 'To stay at home', 'To find a job in Skopje']]] }),
);

C.units.push(
  U('Rights and justice', 'Rights, the courts and crime', `
    <h3>The passive participle</h3>
    <p><b>-н, -т</b> forms with <b>е</b> or <b>беше</b> make the passive: <b>Тој е обвинет за кражба.</b> = He is accused of theft. <b>Крадецот беше уапсен.</b> = The thief was arrested.</p>
    <h3>Whoever is responsible</h3>
    <p><b>оној што</b> / <b>тој што</b> = the one who: <b>Оној што го направил ова ќе одговара.</b> = Whoever did this will answer for it.</p>
    <h3>Legal words</h3>
    <p><b>тужи</b> = to sue, <b>осуди</b> = to sentence, <b>ослободи</b> = to acquit or free, <b>жалба</b> = appeal (and complaint).</p>`, [
    L('Rights', [
      ['права', 'rights'],
      ['слобода', 'freedom / liberty', 'freedom', 'liberty'],
      ['еднаквост', 'equality'],
      ['дискриминација', 'discrimination'],
      ['заштита', 'protection'],
      ['човечки', 'human (adj.)', 'human'],
    ], [
      ['Секој човек има право на образование.', 'Everyone has the right to education.', 'Every person has the right to education.'],
      ['Слободата на говорот е основно право.', 'Freedom of speech is a basic right.', 'Freedom of speech is a fundamental right.'],
      ['Се бориме за еднаквост меѓу мажите и жените.', 'We are fighting for equality between men and women.', 'We fight for equality between men and women.'],
      ['Дискриминацијата на работа е забранета со закон.', 'Discrimination at work is forbidden by law.', 'Discrimination at work is prohibited by law.'],
      ['Децата имаат право на посебна заштита.', 'Children have the right to special protection.'],
      ['Тоа е повреда на човековите права.', 'That is a violation of human rights.', 'It is a violation of human rights.', 'That is a breach of human rights.'],
    ]),
    L('The courts', [
      ['суд', 'court'],
      ['судија', 'judge'],
      ['адвокат', 'lawyer / attorney', 'lawyer', 'attorney', 'solicitor'],
      ['обвинет', 'accused / defendant', 'accused', 'defendant', 'charged'],
      ['сведок', 'witness'],
      ['пресуда', 'verdict / judgement / sentence', 'verdict', 'judgement', 'judgment', 'ruling'],
    ], [
      ['Случајот заврши на суд.', 'The case ended up in court.', 'The case went to court.'],
      ['Судијата ја одложи расправата.', 'The judge postponed the hearing.', 'The judge adjourned the hearing.'],
      ['Ќе ми треба добар адвокат.', 'I will need a good lawyer.'],
      ['Обвинетиот тврди дека е невин.', 'The defendant claims he is innocent.', 'The accused claims that he is innocent.', 'The defendant claims to be innocent.'],
      ['Двајца сведоци го виделе крадецот.', 'Two witnesses saw the thief.', 'Two witnesses reportedly saw the thief.'],
      ['Пресудата ќе биде објавена утре.', 'The verdict will be announced tomorrow.', 'The judgement will be announced tomorrow.', 'The verdict will be published tomorrow.'],
    ]),
    L('Crime', [
      ['кривично дело', 'crime / criminal offence', 'crime', 'criminal offence', 'offence'],
      ['кражба', 'theft / burglary', 'theft', 'burglary', 'robbery'],
      ['крадец', 'thief / burglar', 'thief', 'burglar', 'robber'],
      ['уапси', 'to arrest', 'arrest', 'arrested'],
      ['затвор', 'prison / jail', 'prison', 'jail'],
      ['жртва', 'victim / sacrifice', 'victim', 'sacrifice'],
    ], [
      ['Тоа е тешко кривично дело.', 'That is a serious crime.', 'It is a serious criminal offence.', 'That is a serious offence.'],
      ['Имаше кражба во нашата зграда.', 'There was a burglary in our building.', 'There was a theft in our building.'],
      ['Крадецот влегол низ прозорецот.', 'The thief got in through the window.', 'The burglar came in through the window.', 'The thief apparently got in through the window.'],
      ['Полицијата уапси двајца осомничени.', 'The police arrested two suspects.', 'Police arrested two suspects.'],
      ['Осуден е на пет години затвор.', 'He was sentenced to five years in prison.', 'He has been sentenced to five years in prison.', 'He was sentenced to five years in jail.'],
      ['Жртвите бараат правда.', 'The victims want justice.', 'The victims are demanding justice.', 'The victims are seeking justice.'],
    ]),
  ], { title: 'Сведокот', lines: [
    ['Судија', 'Сведоку, кажете ни што видовте таа вечер.', 'Witness, tell us what you saw that evening.'],
    ['Сведок', 'Се враќав од работа околу десет часот.', "I was coming back from work at about ten o'clock."],
    ['Судија', 'И што се случи?', 'And what happened?'],
    ['Сведок', 'Видов еден човек како излегува од продавницата со торба.', 'I saw a man coming out of the shop with a bag.'],
    ['Адвокат', 'Дали можете да го препознаете тој човек?', 'Can you recognise that man?'],
    ['Сведок', 'Беше темно. Не сум сигурен.', 'It was dark. I am not sure.'],
    ['Адвокат', 'Значи, не можете да тврдите дека тоа бил мојот клиент.', 'So you cannot claim it was my client.'],
    ['Судија', 'Расправата се одложува за следниот месец.', 'The hearing is adjourned until next month.'],
  ], q: [['What did the witness see?', ['A man leaving the shop with a bag', 'A car crash', 'A fight in the street']], ['Why is the witness not sure?', ['It was dark', 'He was drunk', 'He was far away']], ['What happens at the end?', ['The hearing is postponed', 'The defendant goes to prison', 'The witness is arrested']]] }),

  U('The economy', 'Business, economic news and starting a company', `
    <h3>Numbers in news</h3>
    <p><b>илјада</b> (thousand), <b>милион</b>, <b>милијарда</b> (billion). <b>за пет проценти</b> = by five percent: <b>Цените пораснаа за пет проценти.</b></p>
    <h3>Rise and fall</h3>
    <p><b>расте / порасна</b> = rise, rose; <b>паѓа / падна</b> = fall, fell; <b>се зголеми</b> = increased; <b>се намали</b> = decreased.</p>
    <h3>Despite</h3>
    <p><b>и покрај</b> + noun = despite: <b>и покрај кризата</b>. <b>иако</b> + clause = although: <b>иако имаше криза</b>.</p>`, [
    L('Business', [
      ['претпријатие', 'enterprise / business', 'enterprise', 'business', 'company'],
      ['добивка', 'profit'],
      ['загуба', 'loss'],
      ['конкуренција', 'competition', 'the competition'],
      ['клиент', 'client / customer', 'client', 'customer'],
      ['производ', 'product'],
    ], [
      ['Малите претпријатија се основа на економијата.', 'Small businesses are the basis of the economy.', 'Small enterprises are the backbone of the economy.'],
      ['Оваа година имавме добра добивка.', 'This year we made a good profit.', 'We had a good profit this year.'],
      ['Фирмата работи со загуба.', 'The company is running at a loss.', 'The company is making a loss.'],
      ['Конкуренцијата на пазарот е огромна.', 'Competition in the market is huge.', 'The competition on the market is enormous.'],
      ['Клиентот секогаш е во право.', 'The customer is always right.'],
      ['Нашите производи се извезуваат во Европа.', 'Our products are exported to Europe.'],
    ]),
    L('Economic news', [
      ['економија', 'economy / economics', 'economy', 'economics'],
      ['инфлација', 'inflation'],
      ['раст', 'growth'],
      ['криза', 'crisis'],
      ['невработеност', 'unemployment'],
      ['инвестиција', 'investment'],
    ], [
      ['Економијата на земјата полека закрепнува.', "The country's economy is slowly recovering.", 'The economy of the country is slowly recovering.'],
      ['Инфлацијата годинава е над пет проценти.', 'Inflation this year is over five percent.', 'This year inflation is above five percent.'],
      ['Се очекува економски раст од три проценти.', 'Economic growth of three percent is expected.', 'Three percent economic growth is expected.'],
      ['Кризата ги погоди сите.', 'The crisis hit everyone.', 'The crisis affected everyone.'],
      ['Невработеноста кај младите е многу висока.', 'Unemployment among young people is very high.', 'Youth unemployment is very high.'],
      ['Странските инвестиции се зголемија.', 'Foreign investments have increased.', 'Foreign investment has increased.', 'Foreign investments increased.'],
    ]),
    L('Starting a business', [
      ['основа', 'to found / to set up / basis', 'to found', 'to set up', 'to establish', 'basis', 'foundation'],
      ['бизнис', 'business'],
      ['ризик', 'risk'],
      ['вложува', 'to invest', 'invest'],
      ['сопствен', 'own'],
      ['регистрира', 'to register', 'register'],
    ], [
      ['Пред две години основав своја фирма.', 'Two years ago I set up my own company.', 'Two years ago I founded my own company.', 'I started my own company two years ago.'],
      ['Бизнисот оди добро.', 'Business is going well.', 'The business is going well.', 'The business is doing well.'],
      ['Секој почеток носи ризик.', 'Every beginning carries a risk.', 'Every start comes with a risk.', 'Every new start involves risk.'],
      ['Ги вложив сите заштеди во ресторанот.', 'I invested all my savings in the restaurant.', 'I put all my savings into the restaurant.'],
      ['Сакам да бидам сопствен шеф.', 'I want to be my own boss.', 'I would like to be my own boss.'],
      ['Фирмата се регистрира за еден ден.', 'A company can be registered in one day.', 'The company is registered in a day.', 'You can register a company in one day.'],
    ]),
  ], { title: 'Мал бизнис', lines: [
    ['Новинарка', 'Зошто решивте да отворите сопствена пекара?', 'Why did you decide to open your own bakery?'],
    ['Јован', 'Работев дванаесет години за други. Сакав да бидам свој шеф.', 'I worked for others for twelve years. I wanted to be my own boss.'],
    ['Новинарка', 'Беше ли тешко на почетокот?', 'Was it hard at the beginning?'],
    ['Јован', 'Многу. Ги вложив сите заштеди, а првата година работевме со загуба.', 'Very. I invested all my savings, and in the first year we ran at a loss.'],
    ['Новинарка', 'А сега?', 'And now?'],
    ['Јован', 'Сега имаме осум вработени и сѐ повеќе клиенти.', 'Now we have eight employees and more and more customers.'],
    ['Новинарка', 'Што би им препорачале на младите што сакаат да почнат бизнис?', 'What would you recommend to young people who want to start a business?'],
    ['Јован', 'Не плашете се од ризик, но имајте добар план.', 'Do not be afraid of risk, but have a good plan.'],
  ], q: [['What business did Jovan open?', ['A bakery', 'A restaurant', 'A shop']], ['What happened in the first year?', ['They ran at a loss', 'They made a big profit', 'They closed down']], ['How many employees does he have now?', ['Eight', 'Twelve', 'Two']]] }),

  U('Arts and criticism', 'Reviews, taste and interpretation', `
    <h3>Softening an opinion</h3>
    <p><b>Според мене</b> (in my view), <b>колку што знам</b> (as far as I know), <b>донекаде</b> (to some extent) and <b>прилично</b> (fairly) make a review sound fair.</p>
    <h3>Seems</h3>
    <p><b>ми се чини дека</b> = it seems to me that; <b>изгледа</b> = it looks: <b>Изгледа дека режисерот сакал да провоцира.</b></p>
    <h3>Not only… but also</h3>
    <p><b>не само… туку и</b>: <b>Филмот е не само убав, туку и паметен.</b></p>`, [
    L('Reviews', [
      ['критика', 'criticism / review', 'criticism', 'review', 'critique'],
      ['критичар', 'critic'],
      ['рецензија', 'review (written)', 'review', 'write-up'],
      ['оцени', 'to rate / to assess', 'to rate', 'to assess', 'to judge', 'to grade'],
      ['досаден', 'boring / annoying', 'boring', 'dull', 'annoying'],
      ['ремек-дело', 'masterpiece'],
    ], [
      ['Филмот доби одлични критики.', 'The film got excellent reviews.', 'The film received excellent reviews.', 'The movie got great reviews.'],
      ['Критичарите не се согласуваат.', 'The critics do not agree.', 'The critics disagree.'],
      ['Ја прочитав рецензијата во весникот.', 'I read the review in the newspaper.', 'I have read the review in the paper.'],
      ['Како би ја оцениле претставата?', 'How would you rate the play?', 'How would you rate the performance?'],
      ['Романот е долг и прилично досаден.', 'The novel is long and fairly boring.', 'The novel is long and rather dull.', 'The novel is long and quite boring.'],
      ['Ова е вистинско ремек-дело.', 'This is a true masterpiece.', 'This is a real masterpiece.'],
    ]),
    L('Taste and style', [
      ['вкус', 'taste / flavour', 'taste', 'flavour'],
      ['стил', 'style'],
      ['мода', 'fashion'],
      ['елегантен', 'elegant / stylish', 'elegant', 'stylish'],
      ['кич', 'kitsch / bad taste', 'kitsch', 'bad taste'],
      ['се допаѓа', 'to like (it pleases)', 'to like', 'like', 'to please'],
    ], [
      ['За вкусовите не се расправа.', 'There is no accounting for taste.', 'Tastes differ.', 'You cannot argue about taste.'],
      ['Неговиот стил е многу препознатлив.', 'His style is very recognisable.', 'His style is very distinctive.'],
      ['Таа секогаш ја следи модата.', 'She always follows fashion.', 'She always keeps up with fashion.'],
      ['Облечена беше едноставно, но елегантно.', 'She was dressed simply but elegantly.', 'She was dressed simply, but elegantly.'],
      ['Новиот споменик е обичен кич.', 'The new monument is plain kitsch.', 'The new monument is pure kitsch.'],
      ['Ми се допаѓа како пишува.', 'I like the way she writes.', 'I like how he writes.', 'I like the way he writes.', 'I like how she writes.'],
    ]),
    L('Interpretation', [
      ['значење', 'meaning'],
      ['симбол', 'symbol'],
      ['толкува', 'to interpret', 'interpret'],
      ['автор', 'author'],
      ['длабок', 'deep / profound', 'deep', 'profound'],
      ['двосмислен', 'ambiguous'],
    ], [
      ['Кое е значењето на крајот на филмот?', 'What is the meaning of the end of the film?', 'What does the end of the film mean?', 'What is the meaning of the ending of the film?'],
      ['Црвената боја е симбол на љубовта.', 'The colour red is a symbol of love.', 'Red is a symbol of love.'],
      ['Секој читател ја толкува песната поинаку.', 'Every reader interprets the poem differently.', 'Each reader interprets the poem differently.'],
      ['Авторот не сакаше да ја објасни својата слика.', 'The artist did not want to explain his painting.', 'The author did not want to explain his picture.'],
      ['Ова е длабока и тажна книга.', 'This is a deep and sad book.', 'This is a profound and sad book.'],
      ['Крајот е намерно двосмислен.', 'The ending is deliberately ambiguous.', 'The end is deliberately ambiguous.', 'The ending is intentionally ambiguous.'],
    ]),
  ], { title: 'По изложбата', lines: [
    ['Оливера', 'Па, што мислиш? Ти се допадна изложбата?', 'So, what do you think? Did you like the exhibition?'],
    ['Кирил', 'Искрено, не ја разбрав. Една црна линија на бело платно?', 'Honestly, I did not understand it. One black line on a white canvas?'],
    ['Оливера', 'Критичарите велат дека е ремек-дело.', 'The critics say it is a masterpiece.'],
    ['Кирил', 'Критичарите велат многу работи.', 'The critics say a lot of things.'],
    ['Оливера', 'Авторот вели дека линијата е симбол на границата меѓу животот и смртта.', 'The artist says the line is a symbol of the border between life and death.'],
    ['Кирил', 'Ми се чини дека секој може да го толкува како сака.', 'It seems to me that anyone can interpret it however they like.'],
    ['Оливера', 'Можеби токму тоа е поентата.', 'Maybe that is exactly the point.'],
    ['Кирил', 'Можеби. Но цената од десет илјади евра не е двосмислена.', 'Maybe. But the price of ten thousand euros is not ambiguous.'],
  ], q: [['What was the painting?', ['A black line on a white canvas', 'A red circle', 'A portrait of the artist']], ['What do the critics say?', ['It is a masterpiece', 'It is kitsch', 'It is too expensive']], ['What does Kiril find clear?', ['The price', 'The meaning', 'The title']]] }),

  U('History and identity', 'The past, traditions and who we are', `
    <h3>The history past</h3>
    <p>History books often use the л-form without <b>сум</b>, because the writer did not see it: <b>Самуил владеел од Охрид.</b> = Samuel ruled from Ohrid. The plain past is also common for well-known facts.</p>
    <h3>Centuries and years</h3>
    <p><b>во десеттиот век</b> = in the tenth century; <b>во деветнаесеттиот век</b>; <b>во 1991 година</b>, read <b>илјада деветстотини деведесет и прва</b>.</p>
    <h3>Feasts</h3>
    <p>Greetings: <b>Христос воскресе!</b> at Easter (answer: <b>Навистина воскресе!</b>), <b>Среќен Божиќ!</b>, <b>Среќна Нова година!</b>, <b>Честит празник!</b></p>`, [
    L('History', [
      ['историја', 'history'],
      ['век', 'century / age', 'century', 'age'],
      ['војна', 'war'],
      ['империја', 'empire'],
      ['ослободување', 'liberation'],
      ['независност', 'independence'],
    ], [
      ['Сакам да ја учам историјата на Балканот.', 'I like studying the history of the Balkans.', 'I want to study the history of the Balkans.', 'I like learning about the history of the Balkans.'],
      ['Црквата е изградена во четиринаесеттиот век.', 'The church was built in the fourteenth century.'],
      ['Дедо ми не сакаше да зборува за војната.', 'My grandfather did not want to talk about the war.', 'My grandad did not like talking about the war.'],
      ['Македонија со векови била дел од Отоманската Империја.', 'For centuries Macedonia was part of the Ottoman Empire.', 'Macedonia was part of the Ottoman Empire for centuries.'],
      ['Тринаесетти ноември е Денот на ослободувањето на Скопје.', 'The thirteenth of November is the Day of the Liberation of Skopje.', 'November the thirteenth is Skopje Liberation Day.'],
      ['Македонија прогласи независност во 1991 година.', 'Macedonia declared independence in 1991.'],
    ]),
    L('Traditions', [
      ['обичај', 'custom / tradition', 'custom', 'tradition'],
      ['традиција', 'tradition'],
      ['празник', 'holiday / feast day', 'holiday', 'feast day', 'public holiday', 'festival'],
      ['слави', 'to celebrate', 'celebrate'],
      ['оро', 'oro (circle dance)', 'circle dance', 'folk dance'],
      ['носија', 'folk costume', 'traditional costume', 'national costume'],
    ], [
      ['На Велигден е обичај да се кршат јајца.', 'At Easter it is the custom to crack eggs.', 'At Easter it is customary to crack eggs.'],
      ['Ова е стара семејна традиција.', 'This is an old family tradition.'],
      ['Божиќ е најголемиот празник во годината.', 'Christmas is the biggest holiday of the year.', 'Christmas is the biggest feast of the year.'],
      ['Како го славите роденденот?', 'How do you celebrate your birthday?', 'How are you celebrating your birthday?'],
      ['На свадбата сите играа оро.', 'Everyone danced the oro at the wedding.', 'At the wedding everyone danced the oro.', 'Everyone danced in a circle at the wedding.'],
      ['Баба ми ја чува својата носија веќе шеесет години.', 'My grandmother has kept her folk costume for sixty years.', 'My grandma has been keeping her traditional costume for sixty years.'],
    ]),
    L('Identity', [
      ['идентитет', 'identity'],
      ['корени', 'roots'],
      ['припаѓа', 'to belong', 'belong'],
      ['татковина', 'homeland / fatherland', 'homeland', 'fatherland', 'native country'],
      ['мајчин', 'mother (adj.) / native', 'native', "mother's"],
      ['народ', 'people / nation', 'people', 'nation', 'folk'],
    ], [
      ['Јазикот е важен дел од нашиот идентитет.', 'Language is an important part of our identity.'],
      ['Моите корени се од Мариово.', 'My roots are in Mariovo.', 'My family comes from Mariovo.'],
      ['Каде припаѓаш кога живееш во две земји?', 'Where do you belong when you live in two countries?'],
      ['Иселениците никогаш не ја забораваат татковината.', 'Emigrants never forget their homeland.', 'Emigrants never forget the homeland.'],
      ['Македонскиот ми е мајчин јазик.', 'Macedonian is my mother tongue.', 'Macedonian is my native language.', 'Macedonian is my first language.'],
      ['Народот го чува својот јазик и песни.', 'The people preserve their language and songs.', 'The nation keeps its language and songs alive.'],
    ]),
  ], { title: 'Ѓурѓовден во селото', lines: [
    ['Ема', 'Зошто сите се облечени во носии?', 'Why is everyone dressed in folk costumes?'],
    ['Баба', 'Денес е Ѓурѓовден. Така славиме секоја година.', "Today is Saint George's Day. This is how we celebrate every year."],
    ['Ема', 'Каков е овој обичај со цвеќето?', 'What is this custom with the flowers?'],
    ['Баба', 'Наутро девојките береа цвеќе и се миеја со роса, за здравје.', 'In the morning the girls picked flowers and washed with dew, for health.'],
    ['Ема', 'Во Мелбурн немаме такви обичаи.', 'In Melbourne we do not have customs like that.'],
    ['Баба', 'Затоа си тука, внуко. Да ги знаеш своите корени.', 'That is why you are here, my grandchild. So you know your roots.'],
    ['Ема', 'Ќе ме научиш ли да играм оро?', 'Will you teach me to dance the oro?'],
    ['Баба', 'Се разбира! Фати се за рака и следи ме.', 'Of course! Take my hand and follow me.'],
  ], q: [['What feast is it?', ["Saint George's Day", 'Christmas', 'Easter']], ['Where does Ema live?', ['In Melbourne', 'In Skopje', 'In Vienna']], ['What does Ema want to learn?', ['To dance the oro', 'To sing a song', 'To make a costume']]] }),

  U('Debate', 'Making an argument, disagreeing and finding a compromise', `
    <h3>Structuring an argument</h3>
    <p><b>Прво…, второ…</b> (first, second), <b>покрај тоа</b> (besides), <b>од друга страна</b> (on the other hand), <b>на крајот на краиштата</b> (at the end of the day), <b>затоа</b> (therefore).</p>
    <h3>Polite disagreement</h3>
    <p><b>Разбирам што мислите, но…</b> (I understand what you mean, but…), <b>Со почит, не се согласувам.</b>, <b>Не би рекол.</b> (I would not say so.)</p>
    <h3>Even if</h3>
    <p><b>дури и ако</b> = even if: <b>Дури и ако е точно, тоа не е причина.</b></p>`, [
    L('Making a case', [
      ['аргумент', 'argument (a reason)', 'argument', 'point'],
      ['доказ', 'proof / evidence', 'proof', 'evidence'],
      ['тврдење', 'claim / statement', 'claim', 'statement', 'assertion'],
      ['всушност', 'actually / in fact', 'actually', 'in fact', 'in reality'],
      ['покрај тоа', 'besides / in addition', 'besides', 'in addition', 'moreover'],
      ['од друга страна', 'on the other hand'],
    ], [
      ['Имаш ли некој аргумент за тоа?', 'Do you have any argument for that?', 'Have you got any argument for that?'],
      ['Нема ниеден доказ дека е виновен.', 'There is no proof that he is guilty.', 'There is no evidence that he is guilty.'],
      ['Вашето тврдење не е точно.', 'Your claim is not correct.', 'Your claim is not true.', 'Your statement is not accurate.'],
      ['Всушност, ситуацијата е многу посложена.', 'In fact, the situation is much more complicated.', 'Actually, the situation is much more complex.'],
      ['Покрај тоа, проектот е и многу скап.', 'Besides, the project is also very expensive.', 'Moreover, the project is very expensive too.', 'In addition, the project is also very expensive.'],
      ['Од друга страна, никој не нуди подобро решение.', 'On the other hand, nobody is offering a better solution.', 'On the other hand, no one offers a better solution.'],
    ]),
    L('Disagreeing politely', [
      ['спротивно', 'opposite / contrary', 'opposite', 'contrary', 'on the contrary'],
      ['се сомнева', 'to doubt', 'doubt', 'to have doubts'],
      ['гледиште', 'point of view / standpoint', 'point of view', 'standpoint', 'viewpoint'],
      ['погрешно', 'wrong / wrongly / mistaken', 'wrong', 'wrongly', 'mistaken', 'incorrect'],
      ['се разбира', 'of course / naturally', 'of course', 'naturally', 'sure'],
      ['со почит', 'with respect / respectfully', 'with respect', 'respectfully', 'with all due respect'],
    ], [
      ['Напротив, мислам дека е спротивно.', 'On the contrary, I think it is the opposite.', 'Quite the opposite, I think.'],
      ['Се сомневам дека тоа ќе успее.', 'I doubt that it will work.', 'I doubt it will work.', 'I doubt that will succeed.'],
      ['Од мое гледиште, тоа е грешка.', 'From my point of view, it is a mistake.', 'From my standpoint, that is a mistake.'],
      ['Мислам дека погрешно ме разбравте.', 'I think you misunderstood me.', 'I think you have misunderstood me.', 'I think you understood me wrongly.'],
      ['Се разбира, секој има право на свое мислење.', 'Of course, everyone has the right to their own opinion.', 'Naturally, everyone is entitled to their own opinion.'],
      ['Со почит, но не се согласувам со вас.', 'With respect, but I do not agree with you.', 'With all due respect, I disagree with you.', 'With respect, I do not agree with you.'],
    ]),
    L('Finding agreement', [
      ['компромис', 'compromise'],
      ['се договори', 'to agree / to make a deal', 'to agree', 'to make a deal', 'to reach an agreement'],
      ['заеднички', 'common / shared / joint', 'common', 'shared', 'joint', 'mutual'],
      ['отстапка', 'concession'],
      ['средина', 'middle / centre / environment', 'middle', 'centre', 'environment', 'middle ground'],
      ['решава', 'to decide / to solve', 'to decide', 'to solve', 'decide', 'solve'],
    ], [
      ['Мора да најдеме компромис.', 'We must find a compromise.', 'We have to find a compromise.'],
      ['Конечно се договоривме.', 'We finally reached an agreement.', 'We have finally agreed.', 'At last we came to an agreement.'],
      ['Имаме заеднички интерес.', 'We have a common interest.', 'We share a common interest.', 'We have a shared interest.'],
      ['Двете страни направија отстапки.', 'Both sides made concessions.'],
      ['Ајде да се сретнеме на средина.', "Let's meet in the middle.", "Let's meet halfway."],
      ['Ова не го решава проблемот.', 'This does not solve the problem.', 'That does not solve the problem.'],
    ]),
  ], { title: 'Дебата во училиштето', lines: [
    ['Модератор', 'Темата е: треба ли мобилните телефони да се забранат во училиште?', 'The topic is: should mobile phones be banned at school?'],
    ['Мартина', 'Прво, телефоните ги одвлекуваат учениците. Второ, многу деца се зависни од нив.', 'First, phones distract pupils. Second, many children are addicted to them.'],
    ['Давид', 'Со почит, но не се согласувам. Телефонот е и алатка за учење.', 'With respect, I do not agree. The phone is also a tool for learning.'],
    ['Мартина', 'Имаш ли доказ за тоа?', 'Do you have any proof of that?'],
    ['Давид', 'Да. Покрај тоа, родителите сакаат да можат да ги добијат децата.', 'Yes. Besides, parents want to be able to reach their children.'],
    ['Мартина', 'Од друга страна, училиштето има телефон за итни случаи.', 'On the other hand, the school has a phone for emergencies.'],
    ['Модератор', 'Можеме ли да најдеме компромис?', 'Can we find a compromise?'],
    ['Давид', 'Телефоните во торба за време на час, а слободно за време на одмор.', 'Phones in bags during lessons, and free to use during breaks.'],
  ], q: [['What is the debate about?', ['Banning mobile phones at school', 'School uniforms', 'Homework']], ["What is Martina's second argument?", ['Many children are addicted to phones', 'Phones are expensive', 'Phones break easily']], ['What compromise does David suggest?', ['Phones in bags during lessons', 'No phones at all', 'Phones only for teachers']]] }),
);
Object.assign(C.gloss, {
  'аплицирав': '(I) applied', 'позицијата': 'the position', 'менаџер': 'manager', 'продажба': 'sales / sale', 'пријавија': '(they) applied (се пријавија)', 'кандидати': 'candidates',
  'испратете': 'send! (polite)', 'вашата': 'your (the, f., polite)', 'најсилна': 'strongest (f.)', 'мотивационото': 'the motivation (adj.)', 'кратко': 'short (n.)', 'главниот': 'the main',
  'побарам': '(I) ask for', 'новата': 'the new (f.)', 'брзо': 'quickly / fast', 'фирмата': 'the company', 'ефикасен': 'efficient', 'поддржува': '(he, she) supports', 'дадов': '(I) gave',
  'работници': 'workers', 'животот': 'the life', 'пензионира': 'retired (се пензионира)', 'преведувач': 'translator', 'вест': 'news item / piece of news', 'весникот': 'the newspaper', 'веста': 'the news (item)',
  'првата': 'the first (f.)', 'страница': 'page', 'насловот': 'the headline', 'одговара': '(it) matches / answers', 'текстот': 'the text', 'новинарите': 'the journalists', 'известуваат': '(they) report',
  'местото': 'the place', 'настанот': 'the event', 'медиумите': 'the media', 'моќ': 'power', 'поминувам': '(I) spend (time)', 'социјалните': 'the social', 'мрежи': 'networks', 'избриша': 'deleted',
  'неговата': 'his (the, f.)', 'илјадници': 'thousands', 'коментари': 'comments', 'илјади': 'thousand (after a number)', 'следбеници': 'followers', 'споделувај': 'share! (не споделувај = do not share)',
  'јавноста': 'the public', 'одговор': 'answer / reply', 'владата': 'the government', 'според': 'according to', 'анкетата': 'the survey', 'луѓето': 'the people', 'незадоволни': 'dissatisfied (plural)',
  'мнозинството': 'the majority', 'граѓани': 'citizens', 'против': 'against', 'законот': 'the law', 'малцинството': 'the minority', 'глас': 'voice / vote', 'вашиот': 'your (the, m., polite)',
  'прашање': 'question / issue', 'опозицијата': 'the opposition', 'новото': 'the new (n.)', 'покажа': 'showed', 'интересни': 'interesting (plural)', 'резултати': 'results', 'научниците': 'the scientists',
  'работат': '(they) work', 'медицината': 'medicine (the science)', 'експериментот': 'the experiment', 'траеше': 'lasted', 'досега': 'until now / so far', 'успеал': 'managed / succeeded (reported)',
  'пушењето': 'the smoking', 'лоша': 'bad (f.)', 'здравата': 'the healthy (f.)', 'важна': 'important (f.)', 'внимавам': '(I) watch / am careful', 'тежината': 'the weight', 'килограми': 'kilograms',
  'месеци': 'months', 'дебела': 'fat (f.)', 'потреба': 'need', 'физичка': 'physical (f.)', 'здравствено': 'health (adj.)', 'пациентите': 'the patients', 'чекаат': '(they) wait', 'часови': 'hours',
  'медицинските': 'the medical', 'сестри': 'sisters / nurses (медицински сестри)', 'операцијата': 'the operation', 'помина': 'went / passed', 'листата': 'the list', 'долга': 'long (f.)', 'шест': 'six',
  'климата': 'the climate', 'менува': 'changes (се менува)', 'побрзо': 'faster', 'очекуваното': 'what was expected', 'глобалното': 'the global', 'реален': 'real', 'сушата': 'the drought',
  'уништи': 'destroyed', 'житото': 'the grain / the wheat', 'целата': 'the whole (f.)', 'област': 'region / area / field', 'поплавата': 'the flood', 'семејства': 'families', 'останаа': '(they) remained / were left',
  'дом': 'home', 'четириесет': 'forty', 'степени': 'degrees', 'пожарите': 'the fires', 'беа': '(they) were', 'вистинска': 'real / true (f.)', 'обновлива': 'renewable (f.)', 'ставивме': '(we) put',
  'соларни': 'solar (plural)', 'панели': 'panels', 'термоелектраната': 'the thermal power plant', 'цената': 'the price', 'гасот': 'the gas', 'порасна': 'grew / rose', 'потрошувачката': 'the consumption',
  'намалиме': '(we) reduce', 'заштитиме': '(we) protect', 'шумите': 'the forests', 'одржливи': 'sustainable (plural)', 'решенија': 'solutions', 'воведе': 'introduced', 'нови': 'new (plural)', 'мерки': 'measures',
  'емисиите': 'the emissions', 'штетни': 'harmful', 'гасови': 'gases', 'намалат': '(they) reduce (да се намалат = be reduced)', 'јавниот': 'the public', 'нееднаквоста': 'the inequality',
  'општеството': 'the society', 'богатите': 'the rich', 'стануваат': '(they) become', 'побогати': 'richer', 'потекнува': '(he, she) comes from / originates', 'сиромашно': 'poor (n.)', 'средната': 'the middle (f.)',
  'исчезнува': '(it) disappears', 'јазот': 'the gap', 'меѓу': 'between / among', 'сиромашните': 'the poor', 'огромен': 'huge / enormous', 'млади': 'young (plural) / young people', 'иселуваат': '(they) emigrate (се иселуваат)',
  'одлично': 'excellently / excellent', 'бегалци': 'refugees', 'поминаа': '(they) passed', 'австралија': 'Australia', 'германско': 'German (n.)', 'јазикот': 'the language', 'клучен': 'key / crucial',
  'проблеми': 'problems', 'младината': 'the youth', 'поинаква': 'different (f.)', 'веруваат': '(they) believe / trust', 'традиционални': 'traditional (plural)', 'разликата': 'the difference',
  'годините': 'the years / age', 'пензионерите': 'the pensioners', 'собираат': '(they) gather (се собираат)', 'човек': 'person / man', 'образование': 'education', 'слободата': 'the freedom',
  'говорот': 'the speech', 'основно': 'basic / fundamental (n.)', 'бориме': '(we) fight (се бориме)', 'мажите': 'the men', 'жените': 'the women', 'дискриминацијата': 'the discrimination',
  'забранета': 'forbidden (f.)', 'посебна': 'special (f.)', 'повреда': 'violation / injury', 'човековите': 'the human (човекови права = human rights)', 'случајот': 'the case', 'заврши': 'ended',
  'судијата': 'the judge', 'одложи': 'postponed', 'расправата': 'the hearing', 'обвинетиот': 'the defendant', 'невин': 'innocent', 'двајца': 'two (men, people)', 'сведоци': 'witnesses',
  'виделе': 'saw (reported)', 'крадецот': 'the thief', 'пресудата': 'the verdict', 'објавена': 'announced / published (f.)', 'кривично': 'criminal (n.)', 'дело': 'deed / act / work', 'зграда': 'building',
  'влегол': 'got in (reported)', 'прозорецот': 'the window', 'полицијата': 'the police', 'осомничени': 'suspects', 'осуден': 'sentenced / convicted', 'жртвите': 'the victims', 'бараат': '(they) demand / look for',
  'правда': 'justice', 'малите': 'the small', 'претпријатија': 'enterprises / businesses', 'економијата': 'the economy', 'конкуренцијата': 'the competition', 'пазарот': 'the market', 'огромна': 'huge (f.)',
  'клиентот': 'the client / the customer', 'нашите': 'our (the, plural)', 'производи': 'products', 'извезуваат': '(they) export (се извезуваат = are exported)', 'европа': 'Europe', 'земјата': 'the country / the land',
  'полека': 'slowly', 'закрепнува': '(it) recovers', 'инфлацијата': 'the inflation', 'годинава': 'this year', 'очекува': 'expects (се очекува = is expected)', 'економски': 'economic', 'кризата': 'the crisis',
  'погоди': 'hit / affected', 'невработеноста': 'the unemployment', 'младите': 'the young / young people', 'странските': 'the foreign', 'инвестиции': 'investments', 'зголемија': 'increased (се зголемија)',
  'основав': '(I) founded / set up', 'своја': 'own (f.)', 'бизнисот': 'the business', 'оди': 'goes', 'почеток': 'beginning / start', 'вложив': '(I) invested', 'ресторанот': 'the restaurant', 'бидам': '(I) be',
  'одлични': 'excellent (plural)', 'критики': 'reviews / criticisms', 'критичарите': 'the critics', 'согласуваат': '(they) agree (се согласуваат)', 'рецензијата': 'the review', 'оцениле': 'rated (би ја оцениле = would you rate)',
  'прилично': 'fairly / rather / quite', 'вистинско': 'real / true (n.)', 'вкусовите': 'the tastes', 'расправа': 'argues (не се расправа = one does not argue)', 'неговиот': 'his (the)', 'препознатлив': 'recognisable',
  'следи': '(he, she) follows', 'модата': 'the fashion', 'облечена': 'dressed (f.)', 'едноставно': 'simply', 'елегантно': 'elegantly', 'споменик': 'monument', 'обичен': 'ordinary / plain', 'допаѓа': 'pleases (ми се допаѓа = I like)',
  'значењето': 'the meaning', 'црвената': 'the red (f.)', 'љубовта': 'the love', 'читател': 'reader', 'песната': 'the poem / the song', 'поинаку': 'differently', 'авторот': 'the author / the artist',
  'сакаше': 'wanted', 'својата': 'own (the, f.) / his, her', 'длабока': 'deep (f.)', 'намерно': 'deliberately / on purpose', 'историјата': 'the history', 'балканот': 'the Balkans',
  'црквата': 'the church', 'изградена': 'built (f.)', 'четиринаесеттиот': 'the fourteenth', 'векови': 'centuries', 'дел': 'part', 'отоманската': 'the Ottoman (f.)', 'тринаесетти': 'thirteenth',
  'ноември': 'November', 'денот': 'the day', 'ослободувањето': 'the liberation', 'прогласи': 'declared', '1991': '1991 (илјада деветстотини деведесет и прва)', 'велигден': 'Easter',
  'кршат': '(they) break / crack (да се кршат = to be cracked)', 'семејна': 'family (adj., f.)', 'божиќ': 'Christmas', 'најголемиот': 'the biggest', 'годината': 'the year', 'славите': '(you) celebrate',
  'роденденот': 'the birthday', 'играа': '(they) danced / played', 'чува': '(he, she) keeps / looks after', 'шеесет': 'sixty', 'важен': 'important', 'мариово': 'Mariovo (region)',
  'припаѓаш': '(you) belong', 'земји': 'countries', 'иселениците': 'the emigrants', 'забораваат': '(they) forget', 'татковината': 'the homeland', 'народот': 'the people / the nation', 'песни': 'songs',
  'некој': 'some / any / someone', 'ниеден': 'not a single / no', 'виновен': 'guilty', 'вашето': 'your (the, n., polite)', 'ситуацијата': 'the situation', 'посложена': 'more complicated (f.)',
  'проектот': 'the project', 'друга': 'other (f.)', 'страна': 'side / page', 'нуди': '(he, she) offers', 'напротив': 'on the contrary', 'сомневам': '(I) doubt (се сомневам)', 'успее': 'succeed / work',
  'мое': 'my (n.)', 'разбравте': '(you) understood (polite)', 'свое': 'own (n.)', 'почит': 'respect', 'вас': 'you (polite / plural)', 'најдеме': '(we) find', 'договоривме': '(we) agreed (се договоривме)',
  'интерес': 'interest', 'двете': 'both / the two', 'страни': 'sides', 'направија': '(they) made', 'отстапки': 'concessions', 'ајде': "come on / let's", 'сретнеме': '(we) meet', 'проблемот': 'the problem',
});
})();
