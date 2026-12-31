// OpenFluent: Macedonian course, part 6 (CEFR C2). Adds units 51–60, each with three lessons, tips and a story.
// Same formats as mk.js. Never reorder these units: progress refers to them by position.
(() => {
const C = window.OL_COURSES.mk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Nuance and irony', 'Hedging, understatement and saying less than you mean', `
    <h3>The л-form as a raised eyebrow</h3>
    <p>The reported past can show doubt or surprise: <b>Тој бил најпаметен!</b> = So he is supposedly the smartest! <b>Ти си знаел и да готвиш!</b> = So you can cook, who knew!</p>
    <h3>Softeners</h3>
    <p><b>донекаде</b> (to some extent), <b>веројатно</b> (probably), <b>колку што знам</b> (as far as I know) and <b>речиси</b> (almost) keep a claim modest.</p>
    <h3>Not bad = good</h3>
    <p><b>Не е лошо</b> is real praise. <b>Може да помине</b> = it will do. <b>Благо речено</b> = to put it mildly.</p>`, [
    L('Hedging', [
      ['донекаде', 'to some extent / somewhat', 'to some extent', 'somewhat', 'partly'],
      ['веројатно', 'probably / likely', 'probably', 'likely', 'most likely'],
      ['колку што знам', 'as far as I know'],
      ['по сѐ изгледа', 'by all appearances / it seems', 'by all appearances', 'it seems', 'apparently'],
      ['речиси', 'almost / nearly', 'almost', 'nearly'],
    ], [
      ['Донекаде имаш право.', 'You are right to some extent.', 'To some extent you are right.', 'You are partly right.'],
      ['Веројатно нема да дојде.', 'He will probably not come.', 'She probably will not come.', 'He probably will not come.'],
      ['Колку што знам, никој не го проверил тоа.', 'As far as I know, nobody has checked that.', 'As far as I know, no one has checked it.'],
      ['По сѐ изгледа, ќе има избори наесен.', 'By all appearances, there will be elections in autumn.', 'It seems there will be elections in the autumn.'],
      ['Чекавме речиси три часа.', 'We waited almost three hours.', 'We waited for nearly three hours.', 'We waited nearly three hours.'],
    ]),
    L('Irony', [
      ['иронија', 'irony'],
      ['саркастично', 'sarcastically'],
      ['наводно', 'allegedly / supposedly', 'allegedly', 'supposedly', 'apparently'],
      ['исмева', 'to mock / to make fun of', 'to mock', 'to make fun of', 'to ridicule'],
      ['задевање', 'teasing / banter', 'teasing', 'banter'],
    ], [
      ['Не ја разбра иронијата.', 'He did not get the irony.', 'She missed the irony.', 'He did not understand the irony.'],
      ['„Браво, генију“, рече саркастично.', 'Well done, genius, she said sarcastically.', '“Well done, genius,” she said sarcastically.', '“Bravo, genius,” he said sarcastically.'],
      ['Наводно работел, а цел ден седел во кафулето.', 'He was supposedly working, but he sat in the café all day.', 'Supposedly he was working, yet he spent the whole day in the café.'],
      ['Не исмевај го, тоа не е убаво.', 'Do not make fun of him, it is not nice.', 'Do not mock him, that is not nice.'],
      ['Меѓу нив секогаш има пријателско задевање.', 'There is always friendly banter between them.', 'There is always friendly teasing between them.'],
    ]),
    L('Understatement', [
      ['не е лошо', 'not bad (it is good)', 'not bad', "it's not bad"],
      ['може да помине', 'it will do / it is passable', 'it will do', 'it is passable', 'it is OK'],
      ['благо речено', 'to put it mildly'],
      ['скромно', 'modestly / humbly', 'modestly', 'humbly'],
      ['воздржан', 'reserved / restrained', 'reserved', 'restrained'],
    ], [
      ['„Не е лошо“ кај неа значи одлично.', 'From her, “not bad” means excellent.', 'For her, “not bad” means excellent.'],
      ['Хотелот може да помине, но не е за пет ѕвездички.', 'The hotel will do, but it is not five-star.', 'The hotel is passable, but it is not worth five stars.'],
      ['Благо речено, не беше воодушевен.', 'To put it mildly, he was not thrilled.', 'To put it mildly, he was not delighted.'],
      ['Скромно рече дека само малку помогнал.', 'He modestly said he had only helped a little.', 'She said modestly that she had only helped a little.'],
      ['Тој е воздржан во пофалбите.', 'He is sparing with praise.', 'He is reserved in his praise.'],
    ]),
  ], { title: 'Ручек кај свекрвата', lines: [
    ['Свекрва', 'Е, како ти е сармата?', 'Well, how is the sarma?'],
    ['Игор', 'Не е лоша.', 'Not bad.'],
    ['Свекрва', 'Не е лоша?', 'Not bad?'],
    ['Марина', 'Мамо, тој е од Штип. Кај нив тоа значи дека е одлична.', 'Mum, he is from Shtip. For them, that means it is excellent.'],
    ['Свекрва', 'А што вели кога нешто не му се допаѓа?', 'And what does he say when he does not like something?'],
    ['Марина', '„Интересно.“', 'Interesting.'],
    ['Свекрва', 'Минатата недела рече дека мојот ајвар е интересен.', 'Last week he said my ajvar was interesting.'],
    ['Игор', 'Можеби јас ќе ги измијам садовите.', 'Maybe I will do the dishes.'],
  ], q: [['What does “not bad” mean from Igor?', ['It is excellent', 'It is bad', 'He is not hungry']], ['What does he say when he dislikes food?', ['Interesting', 'Not bad', 'Nothing']], ['What did he call the ajvar?', ['Interesting', 'Excellent', 'Too spicy']]] }),

  U('Academic writing', 'Arguing in writing, citing and structuring a paper', `
    <h3>The impersonal voice</h3>
    <p>Papers avoid “I”: <b>Во трудот се анализира…</b> (the paper analyses), <b>Се претпоставува дека…</b> (it is assumed that), <b>Како што се гледа…</b> (as can be seen).</p>
    <h3>Signposts</h3>
    <p><b>прво, второ</b>; <b>понатаму</b> (furthermore); <b>со други зборови</b> (in other words); <b>оттука</b> (hence); <b>заклучно</b> (in conclusion).</p>
    <h3>Commas</h3>
    <p>A comma comes before <b>но</b>, <b>а</b> and <b>туку</b>, and around clauses with <b>кој, што</b> when they add extra information. Before <b>дека</b> and <b>да</b> there is usually no comma.</p>`, [
    L('Structure', [
      ['вовед', 'introduction'],
      ['апстракт', 'abstract (of a paper)', 'abstract'],
      ['фуснота', 'footnote'],
      ['библиографија', 'bibliography', 'references'],
      ['теза', 'thesis'],
    ], [
      ['Воведот треба да го претстави проблемот.', 'The introduction should present the problem.', 'The introduction needs to present the problem.'],
      ['Апстрактот не смее да има повеќе од двесте зборови.', 'The abstract must not be longer than two hundred words.', 'The abstract may not exceed two hundred words.'],
      ['Изворот е наведен во фуснотата.', 'The source is given in the footnote.', 'The source is cited in the footnote.'],
      ['Библиографијата е подредена по азбучен ред.', 'The bibliography is in alphabetical order.', 'The bibliography is arranged alphabetically.'],
      ['Основната теза на трудот е дека јазикот се менува.', 'The main thesis of the paper is that language changes.', "The paper's central thesis is that language changes."],
    ]),
    L('Argument', [
      ['хипотеза', 'hypothesis'],
      ['анализа', 'analysis'],
      ['образложение', 'justification / reasoning / explanation', 'justification', 'reasoning', 'explanation', 'rationale'],
      ['противречност', 'contradiction / inconsistency', 'contradiction', 'inconsistency'],
      ['оттука', 'hence / from here', 'hence', 'from here', 'therefore'],
    ], [
      ['Хипотезата не беше потврдена.', 'The hypothesis was not confirmed.', 'The hypothesis has not been confirmed.'],
      ['Анализата покажува јасен тренд.', 'The analysis shows a clear trend.'],
      ['Одлуката бара подетално образложение.', 'The decision requires a more detailed justification.', 'The decision needs a more detailed explanation.'],
      ['Во неговиот текст има очигледна противречност.', 'There is an obvious contradiction in his text.', 'His text contains an obvious contradiction.'],
      ['Оттука следува дека првата претпоставка е погрешна.', 'Hence it follows that the first assumption is wrong.', 'From this it follows that the first assumption is wrong.'],
    ]),
    L('Sources', [
      ['цитат', 'quotation / quote', 'quotation', 'quote', 'citation'],
      ['цитира', 'to quote / to cite', 'to quote', 'to cite', 'quote'],
      ['литература', 'literature / reading list', 'literature', 'reading list', 'references'],
      ['плагијат', 'plagiarism / plagiarised work', 'plagiarism', 'plagiarised work'],
      ['релевантен', 'relevant'],
    ], [
      ['Подолгите цитати се пишуваат во посебен пасус.', 'Longer quotations are written in a separate paragraph.', 'Longer quotes go in a separate paragraph.'],
      ['Секогаш цитирај го авторот.', 'Always cite the author.', 'Always quote the author.'],
      ['Користената литература е наведена на крајот.', 'The literature used is listed at the end.', 'The sources used are listed at the end.'],
      ['Трудот беше одбиен поради плагијат.', 'The paper was rejected because of plagiarism.', 'The paper was rejected for plagiarism.'],
      ['Овој податок не е релевантен за темата.', 'This fact is not relevant to the topic.', 'This piece of data is not relevant to the subject.'],
    ]),
  ], { title: 'Консултации', lines: [
    ['Професор', 'Ја прочитав вашата теза. Темата е добра, но структурата не е.', 'I have read your thesis. The topic is good, but the structure is not.'],
    ['Студентка', 'Што точно не е во ред?', 'What exactly is wrong?'],
    ['Професор', 'Воведот е подолг од анализата. И хипотезата се појавува дури на дваесеттата страница.', 'The introduction is longer than the analysis. And the hypothesis only appears on page twenty.'],
    ['Студентка', 'Мислев дека е подобро прво да се објасни контекстот.', 'I thought it was better to explain the context first.'],
    ['Професор', 'Контекстот е важен, но читателот мора веднаш да знае што тврдите.', 'Context is important, but the reader must know at once what you are claiming.'],
    ['Студентка', 'А изворите? Дали се доволни?', 'And the sources? Are they enough?'],
    ['Професор', 'Има три цитати без фусноти. Тоа може да се смета за плагијат.', 'There are three quotations without footnotes. That can be considered plagiarism.'],
    ['Студентка', 'Ќе ги поправам до понеделник.', 'I will fix them by Monday.'],
  ], q: [['What is wrong with the thesis?', ['The structure', 'The topic', 'The language']], ['Where does the hypothesis appear?', ['On page twenty', 'In the abstract', 'In the first sentence']], ['Why could it be called plagiarism?', ['Three quotations have no footnotes', 'It was copied from a friend', 'It has no bibliography']]] }),

  U('Negotiation', 'Bargaining, diplomacy and compromise', `
    <h3>Conditional offers</h3>
    <p><b>Ако вие…, ние би…</b> = If you…, we would…: <b>Ако го продолжите рокот, ние би ја намалиле цената.</b></p>
    <h3>Provided that</h3>
    <p><b>под услов</b> / <b>со тоа што</b> = provided that, on the understanding that: <b>Се согласуваме, со тоа што плаќањето е однапред.</b></p>
    <h3>Firm but polite</h3>
    <p><b>Ова е нашата последна понуда.</b> <b>За жал, тоа не можеме да го прифатиме.</b> <b>Ајде да видиме дали има простор.</b> (Let us see if there is room.)</p>`, [
    L('At the table', [
      ['понуда', 'offer / bid', 'offer', 'bid', 'proposal'],
      ['контрапонуда', 'counter-offer', 'counteroffer', 'counter offer'],
      ['клаузула', 'clause'],
      ['попушти', 'to give in / to yield', 'to give in', 'to yield', 'to relent', 'to back down'],
      ['цврст', 'firm / solid', 'firm', 'solid', 'tough'],
    ], [
      ['Ја разгледавме вашата понуда.', 'We have considered your offer.', 'We have looked at your offer.'],
      ['Ќе ви испратиме контрапонуда до петок.', 'We will send you a counter-offer by Friday.'],
      ['Оваа клаузула мора да се избрише од договорот.', 'This clause must be removed from the contract.', 'This clause has to be deleted from the contract.'],
      ['Ниту една страна не сакаше да попушти.', 'Neither side wanted to give in.', 'Neither side was willing to yield.'],
      ['Останаа цврсти до крај.', 'They stayed firm until the end.', 'They held firm to the end.'],
    ]),
    L('Diplomacy', [
      ['такт', 'tact / beat', 'tact', 'beat', 'rhythm'],
      ['посредник', 'mediator / intermediary', 'mediator', 'intermediary', 'go-between'],
      ['тајно', 'secretly / in secret', 'secretly', 'in secret', 'confidentially'],
      ['протокол', 'protocol'],
      ['затегнатост', 'tension / strain', 'tension', 'strain', 'tensions'],
    ], [
      ['За оваа работа треба многу такт.', 'This job needs a lot of tact.', 'This requires a great deal of tact.'],
      ['Обединетите нации испратија посредник.', 'The United Nations sent a mediator.'],
      ['Средбата се одржа тајно.', 'The meeting was held in secret.', 'The meeting took place secretly.'],
      ['Според протоколот, прв зборува домаќинот.', 'According to protocol, the host speaks first.', 'Under protocol, the host speaks first.'],
      ['Затегнатоста меѓу двете земји расте.', 'Tension between the two countries is growing.', 'Tensions between the two countries are rising.'],
    ]),
    L('Compromise', [
      ['заемен', 'mutual / reciprocal', 'mutual', 'reciprocal'],
      ['прифатлив', 'acceptable'],
      ['спогодба', 'agreement / settlement / accord', 'agreement', 'settlement', 'accord', 'treaty'],
      ['потпише', 'to sign', 'sign', 'signed'],
      ['отфрли', 'to reject / to throw away', 'to reject', 'to turn down', 'to throw away'],
    ], [
      ['Договорот се заснова на заемна доверба.', 'The agreement is based on mutual trust.', 'The deal rests on mutual trust.'],
      ['Ова решение е прифатливо за двете страни.', 'This solution is acceptable to both sides.', 'This solution is acceptable for both parties.'],
      ['Спогодбата беше потпишана во Преспа.', 'The agreement was signed at Prespa.', 'The accord was signed at Prespa.'],
      ['Министрите ќе го потпишат документот утре.', 'The ministers will sign the document tomorrow.'],
      ['Синдикатот го отфрли предлогот на владата.', "The union rejected the government's proposal.", "The trade union turned down the government's proposal."],
    ]),
  ], { title: 'Пазарење на пазар', lines: [
    ['Продавач', 'Ќилимот е рачна изработка. Двесте евра.', 'The rug is handmade. Two hundred euros.'],
    ['Туристка', 'Двесте? Убав е, но е премногу. Сто.', 'Two hundred? It is beautiful, but that is too much. One hundred.'],
    ['Продавач', 'Сто? Баба ми го ткаеше три месеци! Сто и осумдесет.', 'One hundred? My grandmother wove it for three months! One hundred and eighty.'],
    ['Туристка', 'Сто и дваесет, и го земам веднаш.', 'One hundred and twenty, and I will take it right away.'],
    ['Продавач', 'Не можам под сто и педесет. Тоа е последна понуда.', 'I cannot go under one hundred and fifty. That is my final offer.'],
    ['Туристка', 'Сто и триесет, ако ми дадете и една мала торба.', 'One hundred and thirty, if you also give me a small bag.'],
    ['Продавач', 'Ајде, нека биде сто и четириесет со торбата. Само за вас.', 'Come on, let it be one hundred and forty with the bag. Just for you.'],
    ['Туристка', 'Договорено!', 'Deal!'],
  ], q: [['What is being sold?', ['A handmade rug', 'A bag', 'A painting']], ['What was the final price?', ['140 euros', '200 euros', '120 euros']], ['What else does the tourist get?', ['A small bag', 'A second rug', 'A discount card']]] }),

  U('The courtroom', 'Trials, evidence and legal argument', `
    <h3>Legal passives</h3>
    <p>Court language prefers the passive: <b>Обвинетиот е ослободен од обвинението.</b> = The defendant has been acquitted. <b>Пресудата е правосилна.</b> = The verdict is final.</p>
    <h3>Reported facts in court</h3>
    <p>The л-form keeps distance from claims: <b>Обвинетиот тврди дека бил дома.</b> = The defendant claims he was at home.</p>
    <h3>Beyond doubt</h3>
    <p><b>без никакво сомнение</b> = beyond any doubt; <b>во отсуство на докази</b> = in the absence of evidence; <b>презумпција на невиност</b> = presumption of innocence.</p>`, [
    L('The trial', [
      ['судење', 'trial'],
      ['обвинение', 'indictment / charge', 'indictment', 'charge', 'charges'],
      ['обвинител', 'prosecutor'],
      ['одбрана', 'defence / the defence', 'defence', 'defense'],
      ['расправа', 'hearing / debate', 'hearing', 'debate', 'discussion'],
    ], [
      ['Судењето почнува следниот месец.', 'The trial starts next month.', 'The trial begins next month.'],
      ['Обвинителството поднесе обвинение за перење пари.', 'The prosecution filed charges of money laundering.', 'The prosecution brought an indictment for money laundering.'],
      ['Обвинителот бара десет години затвор.', 'The prosecutor is asking for ten years in prison.', 'The prosecutor is seeking ten years in prison.'],
      ['Одбраната ќе повика нови сведоци.', 'The defence will call new witnesses.', 'The defense will call new witnesses.'],
      ['Расправата беше затворена за јавноста.', 'The hearing was closed to the public.'],
    ]),
    L('Evidence', [
      ['сведочи', 'to testify / to bear witness', 'to testify', 'to bear witness', 'testify'],
      ['алиби', 'alibi'],
      ['отпечаток', 'print / fingerprint', 'print', 'fingerprint'],
      ['вештачење', 'expert examination / forensic report', 'expert examination', 'expert report', 'forensic report'],
      ['исказ', 'statement / testimony', 'statement', 'testimony', 'deposition'],
    ], [
      ['Таа одби да сведочи против сопругот.', 'She refused to testify against her husband.'],
      ['Обвинетиот има цврсто алиби.', 'The defendant has a solid alibi.', 'The accused has a strong alibi.'],
      ['На пиштолот не најдоа отпечатоци.', 'They found no fingerprints on the gun.', 'No prints were found on the pistol.'],
      ['Вештачењето покажа дека потписот е фалсификуван.', 'The expert examination showed that the signature was forged.', 'The forensic report showed the signature had been forged.'],
      ['Неговиот исказ се разликува од првиот.', 'His statement differs from the first one.', 'His testimony is different from the first one.'],
    ]),
    L('The verdict', [
      ['ослободи', 'to acquit / to release / to free', 'to acquit', 'to release', 'to free'],
      ['осуди', 'to convict / to sentence / to condemn', 'to convict', 'to sentence', 'to condemn'],
      ['правосилен', 'final / legally binding', 'final', 'legally binding', 'binding'],
      ['невиност', 'innocence'],
      ['помилување', 'pardon'],
    ], [
      ['Судот го ослободи поради недостиг од докази.', 'The court acquitted him for lack of evidence.', 'The court acquitted him due to lack of evidence.'],
      ['Беше осуден на три години затвор.', 'He was sentenced to three years in prison.', 'He was sentenced to three years in jail.'],
      ['Пресудата уште не е правосилна.', 'The verdict is not yet final.', 'The judgement is not final yet.'],
      ['Секој има право на презумпција на невиност.', 'Everyone has the right to the presumption of innocence.'],
      ['Претседателот одби да му даде помилување.', 'The president refused to pardon him.', 'The president refused to grant him a pardon.'],
    ]),
  ], { title: 'Завршниот збор', lines: [
    ['Судијка', 'Одбраната има збор.', 'The defence has the floor.'],
    ['Адвокатка', 'Почитуван суде, обвинителството нема ниеден доказ против мојот клиент.', 'Your Honour, the prosecution does not have a single piece of evidence against my client.'],
    ['Адвокатка', 'Нема отпечатоци, нема снимка, а клиентот има алиби.', 'There are no fingerprints, no recording, and my client has an alibi.'],
    ['Обвинител', 'Сведокот јасно го препозна обвинетиот.', 'The witness clearly recognised the defendant.'],
    ['Адвокатка', 'Сведокот прво рече дека било темно, а потоа го смени исказот.', 'The witness first said it was dark, and then changed the statement.'],
    ['Адвокатка', 'Презумпцијата на невиност не е формалност. Барам ослободителна пресуда.', 'The presumption of innocence is not a formality. I ask for an acquittal.'],
    ['Судијка', 'Судот се повлекува на советување. Пресудата ќе биде објавена во петок.', 'The court will retire to deliberate. The verdict will be announced on Friday.'],
    ['Обвинет', 'Само сакам да се заврши ова.', 'I just want this to be over.'],
  ], q: [['What does the defence say is missing?', ['Evidence', 'A witness', 'A judge']], ['What is wrong with the witness statement?', ['The witness changed it', 'It was written in English', 'It was lost']], ['When will the verdict be announced?', ['On Friday', 'Today', 'Next year']]] }),

  U('Science and knowledge', 'How we know things: method, proof and doubt', `
    <h3>Degrees of certainty</h3>
    <p><b>сигурно</b> (certainly), <b>веројатно</b> (probably), <b>можеби</b> (perhaps), <b>тешко дека</b> (hardly): <b>Тешко дека е точно.</b> = It is hardly true.</p>
    <h3>It turned out that</h3>
    <p><b>Се покажа дека…</b> = It turned out that… <b>Се испостави дека…</b> is the same, a little more colloquial.</p>
    <h3>The more we know</h3>
    <p><b>Колку повеќе знаеме, толку повеќе прашања имаме.</b> Use <b>колку…, толку…</b> for growing together.</p>`, [
    L('Method', [
      ['метод', 'method'],
      ['мерење', 'measurement / measuring', 'measurement', 'measuring'],
      ['примерок', 'sample / specimen', 'sample', 'specimen'],
      ['набљудување', 'observation'],
      ['променлива', 'variable'],
    ], [
      ['Научниот метод почнува со прашање.', 'The scientific method starts with a question.', 'The scientific method begins with a question.'],
      ['Мерењата се повторуваат три пати.', 'The measurements are repeated three times.'],
      ['Примерокот е премал за сигурен заклучок.', 'The sample is too small for a firm conclusion.', 'The sample is too small to draw a reliable conclusion.'],
      ['Набљудувањето траеше цела година.', 'The observation lasted a whole year.', 'Observation went on for a whole year.'],
      ['Има премногу променливи за да се предвиди резултатот.', 'There are too many variables to predict the result.', 'There are too many variables to predict the outcome.'],
    ]),
    L('Proof and doubt', [
      ['потврди', 'to confirm', 'confirm', 'confirmed'],
      ['оспори', 'to dispute / to challenge', 'to dispute', 'to challenge', 'to contest'],
      ['скептичен', 'sceptical', 'skeptical'],
      ['сомнеж', 'doubt / suspicion', 'doubt', 'suspicion'],
      ['веродостоен', 'credible / reliable', 'credible', 'reliable', 'trustworthy'],
    ], [
      ['Другите лаборатории не можеа да ги потврдат резултатите.', 'Other laboratories could not confirm the results.', 'Other labs were unable to confirm the results.'],
      ['Неколку научници ја оспорија студијата.', 'Several scientists disputed the study.', 'A few scientists challenged the study.'],
      ['Скептичен сум кон таквите тврдења.', 'I am sceptical of such claims.', 'I am skeptical about such claims.', '~Скептична сум кон таквите тврдења.'],
      ['Се појави сомнеж во податоците.', 'Doubts arose about the data.', 'A doubt appeared about the data.'],
      ['Ова не е веродостоен извор.', 'This is not a credible source.', 'This is not a reliable source.'],
    ]),
    L('Knowledge', [
      ['знаење', 'knowledge'],
      ['мудрост', 'wisdom'],
      ['незнаење', 'ignorance', 'lack of knowledge'],
      ['стручњак', 'expert / specialist', 'expert', 'specialist'],
      ['теорија', 'theory'],
    ], [
      ['Знаењето е моќ.', 'Knowledge is power.'],
      ['Со годините доаѓа и мудроста.', 'Wisdom comes with the years.', 'With age comes wisdom.'],
      ['Незнаењето не е оправдување.', 'Ignorance is no excuse.', 'Ignorance is not an excuse.'],
      ['Да го прашаме стручњакот.', "Let's ask the expert.", 'Let us ask the expert.'],
      ['Тоа функционира во теорија, но не и во пракса.', 'It works in theory, but not in practice.', 'That works in theory but not in practice.'],
    ]),
  ], { title: 'Чудотворниот чај', lines: [
    ['Мајка', 'Прочитав дека овој чај лекува сѐ, од настинка до дебелина.', 'I read that this tea cures everything, from colds to obesity.'],
    ['Синот', 'Каде го прочита тоа?', 'Where did you read that?'],
    ['Мајка', 'На една страница. Имаше и истражување, со голем примерок.', 'On a website. There was also a study, with a big sample.'],
    ['Синот', 'Кој го направил истражувањето?', 'Who did the study?'],
    ['Мајка', 'Компанијата што го продава чајот.', 'The company that sells the tea.'],
    ['Синот', 'Тогаш извинувај, но тоа тешко дека е веродостоен извор.', 'Then sorry, but that is hardly a credible source.'],
    ['Мајка', 'Зошто си толку скептичен? Баба ти пиеше чај секој ден и живееше деведесет години.', 'Why are you so sceptical? Your grandmother drank tea every day and lived to ninety.'],
    ['Синот', 'И пушеше секој ден. Тоа не значи дека цигарите се здрави.', 'And she smoked every day. That does not mean cigarettes are healthy.'],
  ], q: [['What does the tea supposedly cure?', ['Everything', 'Only colds', 'Nothing']], ['Who did the study?', ['The company that sells the tea', 'A university', 'A hospital']], ["What is the son's argument?", ['Correlation does not prove the cause', 'Tea is too expensive', 'His grandmother never drank tea']]] }),
);

C.units.push(
  U('Proverbs and idioms', 'Fixed expressions every native speaker knows', `
    <h3>Proverbs are short</h3>
    <p>They often drop the verb: <b>Капка по капка – вир.</b> (Drop by drop, a pool.) <b>Без мака нема наука.</b> (No pain, no gain; literally “without toil there is no learning”.)</p>
    <h3>Body idioms</h3>
    <p>Many use <b>ми</b>: <b>Ми падна камен од срце.</b> (A weight fell off my mind.) <b>Ми се крева косата.</b> (My hair stands on end.)</p>
    <h3>Old forms</h3>
    <p>Idioms keep old words: <b>в рака</b> instead of <b>во рака</b>, <b>в очи</b> instead of <b>во очи</b>.</p>`, [
    L('Proverbs', [
      ['мака', 'toil / trouble / suffering', 'toil', 'trouble', 'suffering', 'pain'],
      ['наука', 'science / learning / lesson', 'science', 'learning', 'lesson'],
      ['врабец', 'sparrow'],
      ['гулаб', 'pigeon / dove', 'pigeon', 'dove'],
      ['капка', 'drop'],
    ], [
      ['Без мака нема наука.', 'No pain, no gain.', 'Without toil there is no learning.'],
      ['Подобро врабец в рака, отколку гулаб на гранка.', 'A bird in the hand is worth two in the bush.', 'Better a sparrow in the hand than a pigeon on a branch.'],
      ['Капка по капка – вир.', 'Many a little makes a mickle.', 'Drop by drop makes a pool.', 'Little by little.'],
      ['Гладна мечка оро не игра.', 'A hungry bear does not dance.', 'You cannot work on an empty stomach.'],
      ['Кој рано рани, две среќи граби.', 'The early bird catches the worm.', 'Whoever gets up early grabs twice the luck.'],
    ]),
    L('Idioms of feeling', [
      ['нерви', 'nerves'],
      ['срце', 'heart'],
      ['кожа', 'skin / leather', 'skin', 'leather'],
      ['коса', 'hair / scythe', 'hair', 'scythe'],
      ['образ', 'cheek / honour / face', 'cheek', 'honour', 'face', 'shame'],
    ], [
      ['Ми ги кине нервите.', 'He gets on my nerves.', 'She gets on my nerves.', 'It gets on my nerves.'],
      ['Ми падна камен од срце.', 'It was a weight off my mind.', 'A stone fell from my heart.', 'What a relief.'],
      ['Тоа ми влезе под кожа.', 'That got under my skin.', 'It got under my skin.'],
      ['Ми се крева косата кога ќе се сетам.', 'My hair stands on end when I remember it.', 'It makes my hair stand on end when I think of it.'],
      ['Нема образ да ми каже.', 'He does not have the face to tell me.', 'He is too ashamed to tell me.', 'She has no shame to tell me.'],
    ]),
    L('Idioms of deceit', [
      ['магла', 'fog / mist', 'fog', 'mist'],
      ['прав', 'dust'],
      ['вреќа', 'sack / bag', 'sack', 'bag'],
      ['нос', 'nose'],
      ['лага', 'lie / falsehood', 'lie', 'falsehood'],
    ], [
      ['Тој само продава магла.', 'He is just selling hot air.', 'He is only making empty promises.', 'He is just selling fog.'],
      ['Ни фрлаат прав в очи.', 'They are throwing dust in our eyes.', 'They are pulling the wool over our eyes.'],
      ['Не купувај мачка во вреќа.', 'Do not buy a pig in a poke.', 'Do not buy a cat in a sack.'],
      ['Цела година ме водеше за нос.', 'He led me by the nose for a whole year.', 'She strung me along for a whole year.', 'He strung me along for a whole year.'],
      ['Лагата има кратки нозе.', 'Lies have short legs.', 'The truth will out.'],
    ]),
  ], { title: 'Магла', lines: [
    ['Снежана', 'Па, какво беше интервјуто со инвеститорот?', 'So, how was the interview with the investor?'],
    ['Кире', 'Ветуваше фабрика, илјада работни места, автопат…', 'He promised a factory, a thousand jobs, a motorway…'],
    ['Снежана', 'Звучи премногу убаво за да е вистина.', 'It sounds too good to be true.'],
    ['Кире', 'Токму така. Мислам дека продава магла.', 'Exactly. I think he is selling hot air.'],
    ['Снежана', 'Не купувај мачка во вреќа. Побарај документи.', 'Do not buy a pig in a poke. Ask for documents.'],
    ['Кире', 'Побарав. Рече дека ќе ги донесе „следната недела“.', 'I did. He said he would bring them “next week”.'],
    ['Снежана', 'Лагата има кратки нозе. Ќе видиме.', 'Lies have short legs. We will see.'],
    ['Кире', 'Ако се покаже дека е измамник, ми паѓа камен од срце што не потпишав ништо.', 'If he turns out to be a fraud, it will be a weight off my mind that I signed nothing.'],
  ], q: [['What did the investor promise?', ['A factory and a thousand jobs', 'A new hospital', 'A football club']], ['What does Kire think?', ['That he is selling hot air', 'That he is honest', 'That he is a famous man']], ['What does Snezhana advise?', ['To ask for documents', 'To sign quickly', 'To call the police']]] }),

  U('Everyday speech', 'Slang, fillers and how people really talk', `
    <h3>Little words</h3>
    <p><b>бе</b> and <b>ма</b> add emotion: <b>Ајде бе!</b> (Come on!), <b>Ма немој!</b> (No way!). <b>значи</b> and <b>демек</b> fill a pause like “so” and “like”.</p>
    <h3>Words from Turkish</h3>
    <p>Colloquial Macedonian keeps many Turkish words: <b>муабет</b> (chat), <b>гајле</b> (worry), <b>ич</b> (at all), <b>бадијала</b> (for nothing). They sound warm and informal.</p>
    <h3>Short forms</h3>
    <p>In fast speech <b>што</b> becomes <b>шо</b>, <b>сега</b> becomes <b>сеа</b> and <b>нема да</b> becomes <b>нема</b>. Do not write them in formal texts.</p>`, [
    L('Fillers', [
      ['значи', 'so / I mean / (it) means', 'so', 'I mean', 'that is'],
      ['ете', 'there you go / well', 'there you go', 'well', 'you see'],
      ['бе', 'hey / come on (emphasis)', 'hey', 'come on'],
      ['ма', 'oh / but (emphasis)', 'oh', 'but', 'no way'],
      ['демек', 'like / as in / supposedly', 'like', 'as in', 'supposedly', 'sort of'],
    ], [
      ['Значи, утре во осум кај фонтаната?', 'So, tomorrow at eight by the fountain?'],
      ['Ете, сѐ заврши добро.', 'There you go, it all ended well.', 'Well, everything turned out fine.'],
      ['Ајде бе, ќе задоцниме!', 'Come on, we will be late!', 'Hurry up, we are going to be late!'],
      ['Ма немој, стварно?', 'No way, really?', 'Get out, really?'],
      ['Тој е демек најпаметен од сите.', 'He is supposedly the smartest of all.', 'He is like the smartest of everyone.'],
    ]),
    L('Slang', [
      ['гајле', 'worry / care', 'worry', 'care'],
      ['фрка', 'panic / stress / fuss', 'panic', 'stress', 'fuss'],
      ['батка', 'bro / big brother', 'bro', 'big brother', 'brother', 'mate'],
      ['кеш', 'cash'],
      ['муабет', 'chat / conversation / talk', 'chat', 'conversation', 'talk'],
    ], [
      ['Немам гајле.', 'I do not care.', 'I could not care less.', 'I am not worried.'],
      ['Каква фрка пред испитот!', 'What a panic before the exam!', 'Such stress before the exam!'],
      ['Батка, имаш ли запалка?', 'Bro, have you got a lighter?', 'Mate, do you have a lighter?'],
      ['Плаќам само во кеш.', 'I only pay cash.', 'I pay in cash only.'],
      ['Седнавме на кафе и се отвори муабет.', 'We sat down for coffee and got talking.', 'We sat down for a coffee and a conversation started.'],
    ]),
    L('Reactions', [
      ['браво', 'well done / bravo', 'well done', 'bravo', 'great'],
      ['леле', 'oh dear / oh my / wow', 'oh dear', 'oh my', 'wow', 'oh no'],
      ['стварно', 'really / truly', 'really', 'truly', 'seriously'],
      ['ич', 'not at all / at all', 'not at all', 'at all'],
      ['бадијала', 'in vain / for nothing / for free', 'in vain', 'for nothing', 'for free'],
    ], [
      ['Браво, го положи возачкиот!', 'Well done, you passed your driving test!', 'Bravo, you passed the driving test!'],
      ['Леле, колку си пораснал!', 'Oh my, how you have grown!', 'Wow, how much you have grown!'],
      ['Стварно ли се омажи?', 'Did she really get married?', 'Is she really married?'],
      ['Ич не ми се оди на работа.', 'I do not feel like going to work at all.', 'I really do not want to go to work.'],
      ['Бадијала се трудев, никој не дојде.', 'I tried in vain, nobody came.', 'All my effort was for nothing, nobody came.'],
    ]),
  ], { title: 'На кафе', lines: [
    ['Дарко', 'Ајде бе, каде си? Чекам половина час!', 'Come on, where are you? I have been waiting half an hour!'],
    ['Влатко', 'Извини, батка, имаше страшна гужва. Каква фрка!', 'Sorry, bro, there was a terrible traffic jam. What a nightmare!'],
    ['Дарко', 'Ете, дојде. Што ново?', 'Well, you made it. What is new?'],
    ['Влатко', 'Ма, ништо. Значи, демек, ја сменив работата.', 'Oh, nothing. So, like, I changed jobs.'],
    ['Дарко', 'Ма немој! Стварно? Браво!', 'No way! Really? Well done!'],
    ['Влатко', 'Стварно. Платата е подобра, а шефот ич не е како стариот.', 'Really. The pay is better, and the boss is nothing like the old one.'],
    ['Дарко', 'Леле, тоа е за слава. Кафето е мое.', 'Wow, that calls for a celebration. The coffee is on me.'],
    ['Влатко', 'Не, бе, денес јас частам. Плаќам во кеш.', 'No way, today it is my treat. I am paying cash.'],
  ], q: [['Why was Vlatko late?', ['There was a traffic jam', 'He overslept', 'He forgot']], ["What is Vlatko's news?", ['He changed jobs', 'He got married', 'He bought a car']], ['Who pays for the coffee?', ['Vlatko', 'Darko', 'Nobody']]] }),

  U('Poetry and style', 'Reading poems, metaphor and the sound of language', `
    <h3>Word order in poetry</h3>
    <p>Poems move words around for rhythm and rhyme: <b>Бели мугри</b> puts the adjective first, but a poet can also write <b>мугри бели</b>.</p>
    <h3>Rhyme and syllables</h3>
    <p>Because stress is fixed on the third syllable from the end, Macedonian verse often counts syllables and lets rhymes fall on stressed endings: <b>ро-ДЕН / мла-ДЕН</b>.</p>
    <h3>Simile: како</h3>
    <p><b>како</b> = like, as: <b>бело како снег</b>, <b>тивко како во црква</b>. A metaphor drops the <b>како</b>: <b>снегот на косата</b> (grey hair).</p>`, [
    L('Verse', [
      ['стих', 'line of verse / verse', 'line of verse', 'verse', 'line'],
      ['рима', 'rhyme'],
      ['строфа', 'stanza / verse', 'stanza', 'strophe'],
      ['поет', 'poet'],
      ['сонет', 'sonnet'],
    ], [
      ['Овој стих го знаат сите деца.', 'Every child knows this line.', 'All children know this verse.'],
      ['Римата е проста, но звучи убаво.', 'The rhyme is simple, but it sounds nice.', 'The rhyme is simple but it sounds beautiful.'],
      ['Песната има четири строфи.', 'The poem has four stanzas.'],
      ['Конески беше поет, лингвист и професор.', 'Koneski was a poet, a linguist and a professor.'],
      ['Ретко кој денес пишува сонети.', 'Hardly anyone writes sonnets today.', 'Few people write sonnets nowadays.'],
    ]),
    L('Images', [
      ['метафора', 'metaphor'],
      ['споредба', 'comparison / simile', 'comparison', 'simile'],
      ['мотив', 'motif / motive', 'motif', 'motive', 'theme'],
      ['епитет', 'epithet'],
      ['алегорија', 'allegory'],
    ], [
      ['„Снег на косата“ е метафора за староста.', 'Snow on the hair is a metaphor for old age.', '“Snow on the hair” is a metaphor for old age.'],
      ['„Бел како снег“ е стара споредба.', 'White as snow is an old simile.', '“White as snow” is an old simile.', 'White as snow is an old comparison.'],
      ['Печалбата е чест мотив во македонската поезија.', 'Working abroad is a common motif in Macedonian poetry.', 'Migrant work is a frequent theme in Macedonian poetry.'],
      ['Народните песни се полни со постојани епитети.', 'Folk songs are full of fixed epithets.', 'Folk songs are full of standard epithets.'],
      ['Романот може да се чита како алегорија за власта.', 'The novel can be read as an allegory of power.', 'The novel can be read as an allegory about those in power.'],
    ]),
    L('Style', [
      ['звучност', 'sonority / musicality', 'sonority', 'musicality', 'sound'],
      ['тон', 'tone'],
      ['лирски', 'lyrical / lyric', 'lyrical', 'lyric'],
      ['возвишен', 'lofty / sublime / elevated', 'lofty', 'sublime', 'elevated'],
      ['архаичен', 'archaic'],
    ], [
      ['Звучноста на јазикот се губи во преводот.', 'The sound of the language is lost in translation.', 'The musicality of the language gets lost in translation.'],
      ['Тонот на писмото е студен.', 'The tone of the letter is cold.'],
      ['Ова е тивка, лирска песна за мајката.', 'This is a quiet, lyrical poem about the mother.', 'This is a quiet lyric poem about a mother.'],
      ['Говорот му беше премногу возвишен за пригодата.', 'His speech was too lofty for the occasion.', 'His speech was too elevated for the occasion.'],
      ['Некои зборови во песната се архаични.', 'Some words in the poem are archaic.'],
    ]),
  ], { title: 'Тага за југ', lines: [
    ['Наставничка', 'Која е најпознатата песна на Константин Миладинов?', "What is Konstantin Miladinov's best-known poem?"],
    ['Марија', '„Тага за југ“. Ја напишал во Москва, далеку од дома.', '“Longing for the South”. He wrote it in Moscow, far from home.'],
    ['Наставничка', 'Точно. Кој е главниот мотив?', 'Correct. What is the main motif?'],
    ['Бојан', 'Носталгијата. Поетот сонува за сонцето и езерото во Струга.', 'Nostalgia. The poet dreams of the sun and the lake in Struga.'],
    ['Наставничка', 'А зошто северот е мрачен и студен?', 'And why is the north dark and cold?'],
    ['Марија', 'Тоа е и метафора. Студот е и во неговата душа.', 'It is also a metaphor. The cold is in his soul too.'],
    ['Наставничка', 'Одлично. Забележете ја и звучноста на стиховите.', 'Excellent. Notice the sound of the lines too.'],
    ['Бојан', 'Затоа на Струшките вечери на поезијата сите ја рецитираат.', 'That is why everyone recites it at the Struga Poetry Evenings.'],
  ], q: [['Where did Miladinov write the poem?', ['In Moscow', 'In Struga', 'In Skopje']], ['What is the main motif?', ['Nostalgia', 'Love', 'War']], ['What does the cold north stand for?', ["The cold in the poet's soul", 'Winter in Struga', 'The war']]] }),

  U('Memory and legacy', 'History, remembrance and what we leave behind', `
    <h3>Eternal memory</h3>
    <p>Set phrases: <b>Вечна му слава!</b> (Eternal glory to him!), <b>Нека почива во мир.</b> (May he rest in peace.), <b>Бог да го прости.</b> (God rest his soul.)</p>
    <h3>Leaving behind</h3>
    <p><b>остава зад себе</b> = to leave behind: <b>Остави зад себе богато дело.</b> <b>По него остана…</b> = After him there remained…</p>
    <h3>So that we do not forget</h3>
    <p><b>за да не заборавиме</b> = so that we do not forget. <b>Да се памети!</b> = Let it be remembered!</p>`, [
    L('Remembrance', [
      ['спомен', 'memory / keepsake / memorial', 'memory', 'keepsake', 'memorial', 'souvenir'],
      ['одбележува', 'to mark / to commemorate', 'to mark', 'to commemorate', 'to celebrate'],
      ['годишнина', 'anniversary'],
      ['загина', 'to perish / to be killed', 'to perish', 'to be killed', 'died', 'was killed'],
      ['гроб', 'grave / tomb', 'grave', 'tomb'],
    ], [
      ['Ова ми е спомен од баба ми.', 'This is a keepsake from my grandmother.', 'I have this to remember my grandmother by.'],
      ['Секоја година го одбележуваме Илинден.', 'Every year we commemorate Ilinden.', 'We mark Ilinden every year.'],
      ['Оваа година е стогодишнина од неговото раѓање.', 'This year is the hundredth anniversary of his birth.', 'This year marks a hundred years since his birth.'],
      ['Дедо ѝ загинал во војната.', 'Her grandfather was killed in the war.', 'Her grandfather died in the war.'],
      ['На неговиот гроб секогаш има свежо цвеќе.', 'There are always fresh flowers on his grave.'],
    ]),
    L('Heritage', [
      ['наследство', 'heritage / inheritance / legacy', 'heritage', 'inheritance', 'legacy'],
      ['фреска', 'fresco'],
      ['ракопис', 'manuscript / handwriting', 'manuscript', 'handwriting'],
      ['ископина', 'excavation / archaeological site', 'excavation', 'archaeological site', 'dig'],
      ['заштитен', 'protected'],
    ], [
      ['Охрид е дел од светското наследство.', 'Ohrid is part of the world heritage.', 'Ohrid is a World Heritage site.'],
      ['Фреските во Нерези се од дванаесеттиот век.', 'The frescoes in Nerezi are from the twelfth century.', 'The frescoes at Nerezi date from the twelfth century.'],
      ['Најстарите ракописи се чуваат во музеј.', 'The oldest manuscripts are kept in a museum.'],
      ['На ископините кај Стоби најдоа нов мозаик.', 'At the excavations near Stobi they found a new mosaic.', 'A new mosaic was found at the Stobi dig.'],
      ['Старата чаршија е заштитена со закон.', 'The old bazaar is protected by law.'],
    ]),
    L('Legacy', [
      ['остави', 'to leave / to leave behind', 'to leave', 'to leave behind', 'left'],
      ['трага', 'trace / mark / track', 'trace', 'mark', 'track'],
      ['предци', 'ancestors', 'forefathers'],
      ['потомци', 'descendants', 'offspring'],
      ['завет', 'legacy / testament / vow', 'testament', 'vow', 'bequest'],
    ], [
      ['Што сакаш да оставиш зад себе?', 'What do you want to leave behind?', 'What would you like to leave behind?'],
      ['Неговите песни оставија длабока трага.', 'His poems left a deep mark.', 'His poems left a deep impression.'],
      ['Нашите предци живееле на овие ридови.', 'Our ancestors lived on these hills.', 'Our forefathers lived in these hills.'],
      ['Ова е порака за нашите потомци.', 'This is a message for our descendants.'],
      ['Ни остави завет да го чуваме јазикот.', 'He left us a charge to preserve the language.', 'His legacy to us was to preserve the language.', 'He bequeathed us the duty of preserving the language.'],
    ]),
  ], { title: 'Старата фотографија', lines: [
    ['Внука', 'Бабо, кои се луѓево на фотографијава?', 'Grandma, who are these people in this photo?'],
    ['Баба', 'Ова е мојот дедо, Ристо. Ова е сестра му, Ленка.', 'This is my grandfather, Risto. This is his sister, Lenka.'],
    ['Внука', 'Каде е сликано?', 'Where was it taken?'],
    ['Баба', 'Во Солун, пред Првата светска војна. После тоа се преселиле во Битола.', 'In Thessaloniki, before the First World War. After that they moved to Bitola.'],
    ['Внука', 'Зошто заминале?', 'Why did they leave?'],
    ['Баба', 'Војната сѐ смени. Ленка загинала, а дедо ми дошол сам, со оваа фотографија.', 'The war changed everything. Lenka died, and my grandfather came alone, with this photograph.'],
    ['Внука', 'Тоа е сѐ што остана од нив?', 'Is that all that is left of them?'],
    ['Баба', 'Остана и јазикот. Тоа е нашето наследство. Чувај го.', 'The language remained too. That is our heritage. Look after it.'],
  ], q: [['Where was the photo taken?', ['In Thessaloniki', 'In Bitola', 'In Skopje']], ['What happened to Lenka?', ['She died in the war', 'She moved to America', 'She became a teacher']], ['What does Grandma call their heritage?', ['The language', 'The house', 'The photograph']]] }),

  U('Mastery', 'Fine distinctions, register and sounding native', `
    <h3>Вели, кажува, зборува</h3>
    <p><b>вели</b> = says (followed by what was said), <b>кажува</b> = tells (something to someone), <b>зборува</b> = speaks, talks: <b>Вели дека доаѓа. Ми кажа вистина. Зборува брзо.</b></p>
    <h3>Register</h3>
    <p>Formal: <b>Почитувани, Ве молиме…</b> (capital <b>В</b> in letters). Neutral: <b>Здраво, ве молам…</b> Among friends: <b>Ало бе, ајде…</b></p>
    <h3>Phrases natives use</h3>
    <p><b>Пријатно!</b> (Enjoy your meal! / Goodbye!), <b>На здравје!</b> (Cheers! / Bless you!), <b>Нема врска.</b> (Never mind.), <b>Со среќа!</b> (Good luck! / Safe journey!)</p>`, [
    L('Near-synonyms', [
      ['кажува', 'to tell / to say', 'to tell', 'to say', 'tell'],
      ['разговара', 'to talk / to have a conversation', 'to talk', 'to have a conversation', 'to chat'],
      ['забележи', 'to notice / to remark', 'to notice', 'to remark', 'notice', 'noticed'],
      ['сфати', 'to realise / to grasp', 'to realise', 'to realize', 'to grasp', 'to understand'],
      ['дознае', 'to find out / to learn', 'to find out', 'to learn', 'to discover'],
    ], [
      ['Кажи ми ја вистината.', 'Tell me the truth.'],
      ['Треба да разговараме.', 'We need to talk.', 'We have to talk.'],
      ['Никој не забележа дека ја сменив фризурата.', 'Nobody noticed that I had changed my hairstyle.', 'No one noticed my new haircut.'],
      ['Дури подоцна сфатив што сакаше да каже.', 'Only later did I realise what he meant.', 'I only later understood what she wanted to say.'],
      ['Како дозна за тоа?', 'How did you find out about it?', 'How did you find out about that?'],
    ]),
    L('Register', [
      ['почитуван', 'respected / dear (in letters)', 'respected', 'dear', 'esteemed'],
      ['господа', 'gentlemen / sirs', 'gentlemen', 'sirs'],
      ['другар', 'friend / mate / comrade', 'mate', 'pal', 'comrade', 'buddy'],
      ['нашинец', 'fellow countryman / compatriot', 'fellow countryman', 'compatriot'],
      ['официјален', 'official / formal', 'official', 'formal'],
    ], [
      ['Почитувани колеги, ве поздравувам.', 'Dear colleagues, I greet you.', 'Respected colleagues, greetings.'],
      ['Дами и господа, добредојдовте.', 'Ladies and gentlemen, welcome.'],
      ['Тој ми е другар уште од основно училиште.', 'He has been my mate since primary school.', 'He has been my friend since primary school.'],
      ['Во Мелбурн сретнав многу нашинци.', 'In Melbourne I met many fellow countrymen.', 'I met a lot of compatriots in Melbourne.'],
      ['Ова е официјален документ, пишувај формално.', 'This is an official document, write formally.'],
    ]),
    L('Sounding native', [
      ['нема врска', 'never mind / it does not matter', 'never mind', 'it does not matter', 'no problem'],
      ['во ред', 'all right / OK / in order', 'all right', 'OK', 'in order', 'fine'],
      ['на здравје', 'cheers / bless you', 'cheers', 'bless you'],
      ['пријатно', 'enjoy your meal / goodbye / pleasant', 'enjoy your meal', 'goodbye', 'pleasant', 'bon appetit'],
      ['со среќа', 'good luck / safe journey', 'good luck', 'safe journey', 'all the best'],
    ], [
      ['Нема врска, ќе се видиме друг пат.', 'Never mind, we will see each other another time.', 'Never mind, see you another time.'],
      ['Дали е сѐ во ред?', 'Is everything all right?', 'Is everything OK?'],
      ['На здравје! За нашето пријателство!', 'Cheers! To our friendship!'],
      ['Повелете, пријатно!', 'Help yourselves, enjoy your meal!', 'Here you are, enjoy!'],
      ['Со среќа на новата работа!', 'Good luck in your new job!', 'Good luck with the new job!', 'All the best in the new job!'],
    ]),
  ], { title: 'Гостин во Битола', lines: [
    ['Домаќинка', 'Повелете, седнете. Пријатно!', 'Come in, sit down. Enjoy your meal!'],
    ['Џон', 'Благодарам. Ова мириса одлично. Што е?', 'Thank you. This smells wonderful. What is it?'],
    ['Домаќин', 'Пастрмајлија. Ракија пред тоа? На здравје!', 'Pastrmajlija. A rakija first? Cheers!'],
    ['Џон', 'На здравје! За гостопримството!', 'Cheers! To your hospitality!'],
    ['Домаќинка', 'Леле, колку убаво зборувате македонски! Каде научивте?', 'Oh my, how well you speak Macedonian! Where did you learn?'],
    ['Џон', 'Секој ден по малку, демек, капка по капка.', 'A little every day, you know, drop by drop.'],
    ['Домаќин', 'Ха! И поговорки знаете! Вие сте веќе нашинец.', 'Ha! You even know proverbs! You are one of us already.'],
    ['Џон', 'Ете, без мака нема наука.', 'Well, no pain, no gain.'],
  ], q: [['What do the hosts serve?', ['Pastrmajlija', 'Burek', 'Fish soup']], ['How did John learn Macedonian?', ['A little every day', 'At university', 'From his wife']], ['What does the host call John?', ['One of us', 'A tourist', 'A professor']]] }),
);
Object.assign(C.gloss, {
  'проверил': 'checked (reported)', 'изгледа': 'it seems / looks', 'избори': 'elections', 'разбра': 'understood / got', 'иронијата': 'the irony', 'генију': 'genius (calling someone)', 'работел': 'was working (reported)',
  'седел': 'sat (reported)', 'кафулето': 'the café', 'исмевај': 'mock! (не исмевај = do not mock)', 'нив': 'them', 'пријателско': 'friendly (n.)', 'лошо': 'bad (n.)', 'помине': 'pass (може да помине = it will do)',
  'ѕвездички': 'stars (little stars)', 'благо': 'mildly / gently', 'воодушевен': 'thrilled / delighted', 'помогнал': 'helped (reported)', 'пофалбите': 'the praise', 'воведот': 'the introduction',
  'претстави': 'present / introduce', 'апстрактот': 'the abstract', 'смее': 'may / is allowed', 'двесте': 'two hundred', 'зборови': 'words', 'изворот': 'the source', 'фуснотата': 'the footnote',
  'библиографијата': 'the bibliography', 'подредена': 'arranged / ordered (f.)', 'азбучен': 'alphabetical', 'основната': 'the basic / the main (f.)', 'трудот': 'the paper / the work', 'хипотезата': 'the hypothesis',
  'потврдена': 'confirmed (f.)', 'анализата': 'the analysis', 'покажува': 'shows', 'јасен': 'clear', 'тренд': 'trend', 'одлуката': 'the decision', 'подетално': 'more detailed', 'текст': 'text',
  'очигледна': 'obvious (f.)', 'следува': 'follows', 'подолгите': 'the longer', 'цитати': 'quotations', 'пишуваат': 'are written (се пишуваат)', 'посебен': 'separate / special', 'цитирај': 'cite! / quote!',
  'користената': 'the used (f.)', 'наведена': 'listed / stated (f.)', 'одбиен': 'rejected', 'податок': 'piece of data / fact', 'темата': 'the topic', 'разгледавме': '(we) considered / looked at',
  'испратиме': '(we) send', 'избрише': 'delete / remove', 'цврсти': 'firm (plural)', 'крај': 'end', 'обединетите': 'the united', 'нации': 'nations', 'испратија': '(they) sent', 'средбата': 'the meeting',
  'одржа': 'was held (се одржа)', 'протоколот': 'the protocol', 'домаќинот': 'the host', 'затегнатоста': 'the tension', 'заснова': 'is based (се заснова)', 'заемна': 'mutual (f.)', 'доверба': 'trust',
  'прифатливо': 'acceptable (n.)', 'спогодбата': 'the agreement', 'потпишана': 'signed (f.)', 'преспа': 'Prespa (lake)', 'министрите': 'the ministers', 'потпишат': '(they) sign', 'синдикатот': 'the trade union',
  'судењето': 'the trial', 'следниот': 'next (the, m.)', 'обвинителството': 'the prosecution', 'поднесе': 'filed / submitted', 'обвинителот': 'the prosecutor', 'одбраната': 'the defence', 'повика': 'call / summon',
  'затворена': 'closed (f.)', 'одби': 'refused', 'сопругот': 'the husband', 'цврсто': 'solid / firm (n.)', 'пиштолот': 'the pistol / the gun', 'најдоа': '(they) found', 'отпечатоци': 'fingerprints / prints',
  'вештачењето': 'the expert examination', 'потписот': 'the signature', 'фалсификуван': 'forged / falsified', 'разликува': 'differs (се разликува)', 'судот': 'the court', 'правосилна': 'final / legally binding (f.)',
  'презумпција': 'presumption', 'претседателот': 'the president', 'научниот': 'the scientific', 'мерењата': 'the measurements', 'повторуваат': 'are repeated (се повторуваат)', 'примерокот': 'the sample',
  'премал': 'too small', 'набљудувањето': 'the observation', 'цела': 'whole / entire (f.)', 'променливи': 'variables', 'предвиди': 'predict', 'резултатот': 'the result', 'лаборатории': 'laboratories',
  'можеа': '(they) could', 'потврдат': '(they) confirm', 'резултатите': 'the results', 'неколку': 'several / a few', 'научници': 'scientists', 'оспорија': '(they) disputed', 'студијата': 'the study',
  'кон': 'towards / of', 'таквите': 'such (the, plural)', 'тврдења': 'claims', 'појави': 'appeared (се појави)', 'податоците': 'the data', 'знаењето': 'the knowledge', 'мудроста': 'the wisdom',
  'незнаењето': 'the ignorance', 'оправдување': 'excuse / justification', 'прашаме': '(we) ask', 'стручњакот': 'the expert', 'функционира': 'works / functions', 'пракса': 'practice',
  'в': 'in (old form of во)', 'гранка': 'branch', 'вир': 'pool (in a river)', 'гладна': 'hungry (f.)', 'рани': 'gets up early', 'среќи': 'lucks / fortunes', 'граби': 'grabs', 'кине': 'tears (ми ги кине нервите = gets on my nerves)',
  'нервите': 'the nerves', 'падна': 'fell', 'крева': 'rises / lifts (ми се крева косата = my hair stands on end)', 'косата': 'the hair', 'сетам': '(I) remember (се сетам)', 'каже': 'say / tell',
  'продава': 'sells', 'фрлаат': '(they) throw', 'купувај': 'buy! (не купувај = do not buy)', 'мачка': 'cat', 'водеше': 'led / was leading', 'лагата': 'the lie', 'кратки': 'short (plural)', 'нозе': 'legs',
  'фонтаната': 'the fountain', 'задоцниме': '(we) are late', 'немој': "don't! (ма немој = no way)", 'најпаметен': 'the smartest', 'каква': 'what (a) / what kind of (f.)', 'запалка': 'lighter',
  'седнавме': '(we) sat down', 'отвори': 'opened (се отвори = started)', 'возачкиот': 'the driving test / licence', 'пораснал': 'grown (have grown)', 'трудев': '(I) tried hard (се трудев)', 'знаат': '(they) know',
  'римата': 'the rhyme', 'проста': 'simple (f.)', 'звучи': 'sounds', 'строфи': 'stanzas', 'конески': 'Koneski (poet and linguist)', 'лингвист': 'linguist', 'сонети': 'sonnets', 'староста': 'old age',
  'печалбата': 'working abroad (печалба)', 'полни': 'full (plural)', 'постојани': 'constant / fixed (plural)', 'епитети': 'epithets', 'власта': 'the authorities / power', 'звучноста': 'the sonority',
  'губи': 'is lost (се губи)', 'тонот': 'the tone', 'писмото': 'the letter', 'студен': 'cold', 'лирска': 'lyrical (f.)', 'мајката': 'the mother', 'пригодата': 'the occasion', 'некои': 'some',
  'архаични': 'archaic (plural)', 'одбележуваме': '(we) commemorate', 'илинден': 'Ilinden (2 August, national holiday)', 'стогодишнина': 'hundredth anniversary', 'раѓање': 'birth', 'ѝ': 'to her / her',
  'загинал': 'was killed (reported)', 'свежо': 'fresh (n.)', 'цвеќе': 'flowers', 'светското': 'the world (adj.)', 'фреските': 'the frescoes', 'нерези': 'Nerezi (monastery near Skopje)', 'дванаесеттиот': 'the twelfth',
  'најстарите': 'the oldest', 'ракописи': 'manuscripts', 'чуваат': 'are kept (се чуваат)', 'ископините': 'the excavations', 'стоби': 'Stobi (ancient city)', 'мозаик': 'mosaic', 'заштитена': 'protected (f.)',
  'оставиш': '(you) leave', 'себе': 'oneself (зад себе = behind)', 'оставија': '(they) left', 'живееле': 'lived (reported)', 'ридови': 'hills', 'чуваме': '(we) keep / preserve', 'кажи': 'tell!',
  'разговараме': '(we) talk', 'забележа': 'noticed', 'сменив': '(I) changed', 'фризурата': 'the hairstyle', 'дури': 'only / even / until', 'сфатив': '(I) realised', 'дозна': '(you) found out',
  'почитувани': 'dear / respected (plural)', 'колеги': 'colleagues', 'поздравувам': '(I) greet', 'дами': 'ladies', 'добредојдовте': 'welcome', 'мелбурн': 'Melbourne', 'нашинци': 'compatriots',
  'пишувај': 'write!', 'формално': 'formally', 'врска': 'connection / link (нема врска = never mind)', 'пат': 'time / road / way', 'здравје': 'health', 'нашето': 'our (the, n.)', 'пријателство': 'friendship',
  'повелете': 'here you are / come in / help yourselves',
});
})();
