// OpenFluent grammar for Bulgarian: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js; loads with the course.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
// Bulgarian has no infinitive, so verbs are listed by their "I" form (пиша = I write, to write).
window.OL_GRAMMAR = window.OL_GRAMMAR || {};
window.OL_GRAMMAR.bg = {
  pron: ['аз', 'ти', 'той / тя', 'ние', 'вие', 'те'],
  pastNote: 'The past column shows the simple past (aorist), used for one finished action: аз писах = I wrote. For съм, имам and знам it shows the past people actually use: бях, имах, знаех. Verbs marked (perf.) describe one completed action; their present forms are used after да and ще: искам да кажа, ще дойда.',
  topics: [
    { id: 'gender', t: 'Gender: този, тази, това', lv: 'A1',
      body: `<p>The last letter usually shows the gender. A consonant is masculine (<b>този град</b>), <b>-а, -я</b> is feminine (<b>тази жена</b>), and <b>-о, -е</b> is neuter (<b>това кафе</b>).</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td></tr><tr><td>this</td><td>този</td><td>тази</td><td>това</td></tr><tr><td>one</td><td>един</td><td>една</td><td>едно</td></tr><tr><td>long</td><td>дълъг</td><td>дълга</td><td>дълго</td></tr></table>
<p>Some feminine nouns end in a consonant: <b>нощ, сол, любов, радост</b>. Men can end in <b>-а</b>: <b>баща, колега, съдия</b>.</p>`,
      d: [
        ['___ кафе е горещо.', ['Това', 'Този', 'Тази'], 'This coffee is hot.'],
        ['___ жена е лекарка.', ['Тази', 'Този', 'Това'], 'This woman is a doctor.'],
        ['___ град е стар.', ['Този', 'Тази', 'Това'], 'This town is old.'],
        ['Това е ___ книга.', ['моята', 'моят', 'моето'], 'This is my book.'],
        ['Имам ___ брат.', ['един', 'една', 'едно'], 'I have one brother.'],
        ['Нощта беше ___.', ['дълга', 'дълъг', 'дълго'], 'The night was long.'],
      ] },
    { id: 'article', t: 'The article: -ът, -та, -то, -те', lv: 'A1',
      body: `<p>Bulgarian has no separate word for “the”: it is added to the end of the noun.</p>
<table><tr><td>masculine</td><td>град → градът / града</td></tr><tr><td>feminine</td><td>жена → жената</td></tr><tr><td>neuter</td><td>море → морето</td></tr><tr><td>plural</td><td>деца → децата, градове → градовете</td></tr></table>
<p>Masculine nouns have two forms. The full <b>-ът (-ят)</b> is written for the subject: <b>Градът е стар.</b> The short <b>-а (-я)</b> is written everywhere else: <b>Виждам града. Отивам в града.</b> In speech both sound almost the same.</p>`,
      d: [
        ['Къде е ___?', ['гарата', 'гарато', 'гарите'], 'Where is the station?'],
        ['___ е много хубаво.', ['Морето', 'Морета', 'Мората'], 'The sea is very beautiful.'],
        ['___ спят.', ['Децата', 'Детето', 'Дете'], 'The children are sleeping.'],
        ['Учителят е в ___.', ['стаята', 'стаят', 'стаято'], 'The teacher is in the room.'],
        ['Виждам ___.', ['мъжа', 'мъжът', 'мъжта'], 'I see the man.'],
        ['___ ми е зелен.', ['Чадърът', 'Чадъра', 'Чадъри'], 'My umbrella is green.'],
      ] },
    { id: 'tobe', t: 'To be: съм, си, е', lv: 'A1',
      body: `<table><tr><td>аз съм</td><td>ние сме</td></tr><tr><td>ти си</td><td>вие сте</td></tr><tr><td>той, тя, то е</td><td>те са</td></tr></table>
<p>These little words never start a sentence: <b>Студент съм.</b> or <b>Аз съм студент.</b>, never “Съм студент”. Polite <b>вие</b> is used for one person you do not know well.</p>`,
      d: [
        ['Аз ___ от България.', ['съм', 'си', 'е'], 'I am from Bulgaria.'],
        ['Ти ___ ли гладен?', ['си', 'съм', 'сте'], 'Are you hungry?'],
        ['Те ___ вкъщи.', ['са', 'е', 'сме'], 'They are at home.'],
        ['Ние ___ студенти.', ['сме', 'сте', 'са'], 'We are students.'],
        ['Вие ___ ли господин Петров?', ['сте', 'си', 'са'], 'Are you Mr Petrov?'],
        ['Тя ___ лекарка.', ['е', 'са', 'съм'], 'She is a doctor.'],
      ] },
    { id: 'present', t: 'The present tense', lv: 'A1',
      body: `<p>There are three patterns, named after the vowel of the <b>ти</b> form.</p>
<table><tr><td></td><td>чета (е)</td><td>говоря (и)</td><td>гледам (а)</td></tr><tr><td>аз</td><td>чета</td><td>говоря</td><td>гледам</td></tr><tr><td>ти</td><td>четеш</td><td>говориш</td><td>гледаш</td></tr><tr><td>той, тя</td><td>чете</td><td>говори</td><td>гледа</td></tr><tr><td>ние</td><td>четем</td><td>говорим</td><td>гледаме</td></tr><tr><td>вие</td><td>четете</td><td>говорите</td><td>гледате</td></tr><tr><td>те</td><td>четат</td><td>говорят</td><td>гледат</td></tr></table>
<p>One form covers “I read” and “I am reading”. The <b>той</b> form is the shortest: learn it and the others follow.</p>`,
      d: [
        ['Аз ___ в банка.', ['работя', 'работи', 'работят'], 'I work in a bank.'],
        ['Какво ___ ти?', ['правиш', 'прави', 'правя'], 'What are you doing?'],
        ['Те ___ вестник.', ['четат', 'чета', 'четете'], 'They are reading a newspaper.'],
        ['Ние ___ български.', ['говорим', 'говорят', 'говорите'], 'We speak Bulgarian.'],
        ['Къде ___ вие?', ['живеете', 'живееш', 'живея'], 'Where do you live?'],
        ['Той ___ кафе всяка сутрин.', ['пие', 'пия', 'пият'], 'He drinks coffee every morning.'],
      ] },
    { id: 'plural', t: 'Plurals and counting', lv: 'A1',
      body: `<p>Most masculine nouns add <b>-и</b> or <b>-ове</b>: <b>студент → студенти</b>, <b>парк → паркове</b>. Feminine nouns change <b>-а, -я</b> to <b>-и</b>: <b>жена → жени</b>. Neuter nouns take <b>-а</b> or <b>-ета</b>: <b>село → села</b>, <b>момиче → момичета</b>. Irregular: <b>дете → деца</b>, <b>човек → хора</b>.</p>
<p>After a number, masculine things take a special count form in <b>-а (-я)</b>: <b>два хляба, пет града, колко билета</b>. Words for men do not: <b>двама студенти</b>.</p>`,
      d: [
        ['Имам две ___.', ['сестри', 'сестра', 'сестрите'], 'I have two sisters.'],
        ['В града има много ___.', ['паркове', 'парка', 'паркът'], 'There are many parks in the city.'],
        ['Купих три ___.', ['хляба', 'хлябове', 'хлябът'], 'I bought three loaves of bread.'],
        ['Тези ___ са скъпи.', ['обувки', 'обувка', 'обувката'], 'These shoes are expensive.'],
        ['Имаме две ___.', ['деца', 'дете', 'децата'], 'We have two children.'],
        ['Колко ___ има в къщата?', ['стаи', 'стая', 'стаята'], 'How many rooms are there in the house?'],
      ] },
    { id: 'questions', t: 'Questions with ли', lv: 'A1',
      body: `<p>A yes/no question needs <b>ли</b> after the word you ask about, usually the verb: <b>Говорите ли английски?</b> = Do you speak English?</p>
<p>Put <b>ли</b> after another word to stress it: <b>Ти ли си Мария?</b> = Is it you who is Maria? With <b>съм</b> forms, <b>ли</b> comes before them: <b>Гладен ли си?</b></p>
<p>Question words: <b>какво</b> what, <b>кой</b> who, <b>къде</b> where, <b>кога</b> when, <b>как</b> how, <b>защо</b> why, <b>колко</b> how much.</p>`,
      d: [
        ['Говорите ___ английски?', ['ли', 'не', 'да'], 'Do you speak English?'],
        ['___', ['Ти студент ли си?', 'Ти ли студент си?', 'Ли ти си студент?'], 'Are you a student?'],
        ['Искаш ___ кафе?', ['ли', 'се', 'ще'], 'Do you want coffee?'],
        ['___ живееш?', ['Къде', 'Какво', 'Кой'], 'Where do you live?'],
        ['___ се казваш?', ['Как', 'Какво', 'Кой'], 'What is your name?'],
        ['Свободно ___ е това място?', ['ли', 'да', 'не'], 'Is this seat free?'],
      ] },
    { id: 'possess', t: 'My and your: моят, ми', lv: 'A2',
      body: `<p>The short forms come after the noun, which then takes the article: <b>майка ми</b> (my mother), <b>колата му</b> (his car), <b>къщата им</b> (their house). Close family in the singular drops the article: <b>баща ми, сестра ти</b>.</p>
<table><tr><td>ми</td><td>ти</td><td>му</td><td>ѝ</td><td>ни</td><td>ви</td><td>им</td></tr><tr><td>my</td><td>your</td><td>his</td><td>her</td><td>our</td><td>your</td><td>their</td></tr></table>
<p>The long forms stress the owner: <b>Това е моят телефон, не твоят.</b> <b>си</b> means “my, your, his… own”, pointing back to the subject: <b>Тя обича баща си.</b></p>`,
      d: [
        ['Как се казва сестра ___?', ['ти', 'те', 'теб'], 'What is your sister\'s name?'],
        ['Къщата ___ е голяма.', ['им', 'ги', 'тях'], 'Their house is big.'],
        ['___ е в гаража.', ['Колата му', 'Колата го', 'Кола му'], 'His car is in the garage.'],
        ['Това е ___ телефон.', ['моят', 'моята', 'моето'], 'This is my phone.'],
        ['Къде са ключовете ___?', ['ни', 'нас', 'наши'], 'Where are our keys?'],
        ['Тя обича баща ___.', ['си', 'се', 'я'], 'She loves her (own) father.'],
      ] },
    { id: 'objpron', t: 'Me, you, him: ме, те, го', lv: 'A2',
      body: `<p>Object pronouns are short and stand before the verb: <b>Обичам те.</b> = I love you. <b>Виждам го.</b> = I see him / it.</p>
<table><tr><td>ме</td><td>те</td><td>го</td><td>я</td><td>ни</td><td>ви</td><td>ги</td></tr><tr><td>me</td><td>you</td><td>him, it</td><td>her, it</td><td>us</td><td>you</td><td>them</td></tr></table>
<p>“It” follows the gender of the noun: a book is feminine, so <b>Не я виждам.</b> They never start a sentence: <b>Виждам го</b>, but <b>Аз го виждам.</b></p>`,
      d: [
        ['Видях Иван и ___ поздравих.', ['го', 'му', 'него'], 'I saw Ivan and greeted him.'],
        ['Обичам ___.', ['те', 'ти', 'ме'], 'I love you.'],
        ['Чакай ___!', ['ме', 'ми', 'аз'], 'Wait for me!'],
        ['Къде е книгата? Не ___ виждам.', ['я', 'го', 'ѝ'], 'Where is the book? I cannot see it.'],
        ['Децата са в парка. Ще ___ взема в пет.', ['ги', 'им', 'те'], 'The children are in the park. I will pick them up at five.'],
        ['Ти ли ___ търсиш?', ['ме', 'ми', 'аз'], 'Are you looking for me?'],
      ] },
    { id: 'future', t: 'The future: ще and няма да', lv: 'A2',
      body: `<p><b>ще</b> + present form = future. It never changes: <b>ще дойда, ще дойдеш, ще дойдат</b>.</p>
<p>The negative is <b>няма да</b>: <b>Няма да дойда.</b> = I will not come. In a question, <b>ли</b> goes after the verb: <b>Ще дойдеш ли?</b></p>`,
      d: [
        ['Утре ___ вали.', ['ще', 'щях', 'бих'], 'It will rain tomorrow.'],
        ['Аз ___ дойда на купона.', ['няма да', 'ще не', 'не да'], 'I will not come to the party.'],
        ['Ти ще ___ ли довечера?', ['дойдеш', 'дойдох', 'дойдохме'], 'Will you come tonight?'],
        ['Ние ___ пътуваме за Варна.', ['ще', 'щем', 'щеме'], 'We will travel to Varna.'],
        ['Той няма да ___ днес.', ['работи', 'работил', 'работеше'], 'He will not work today.'],
        ['Какво ще ___ утре?', ['правиш', 'правеше', 'правил'], 'What will you do tomorrow?'],
      ] },
    { id: 'aorist', t: 'The simple past: писах, видях', lv: 'A2',
      body: `<p>The aorist tells what happened: one finished action in the past.</p>
<table><tr><td></td><td>писах</td><td>видях</td><td>купих</td></tr><tr><td>аз</td><td>писах</td><td>видях</td><td>купих</td></tr><tr><td>ти</td><td>писа</td><td>видя</td><td>купи</td></tr><tr><td>той, тя</td><td>писа</td><td>видя</td><td>купи</td></tr><tr><td>ние</td><td>писахме</td><td>видяхме</td><td>купихме</td></tr><tr><td>вие</td><td>писахте</td><td>видяхте</td><td>купихте</td></tr><tr><td>те</td><td>писаха</td><td>видяха</td><td>купиха</td></tr></table>
<p>The <b>ти</b> and <b>той</b> forms are the same. The past does not change for gender.</p>`,
      d: [
        ['Вчера ___ писмо.', ['написах', 'напиша', 'напишат'], 'Yesterday I wrote a letter.'],
        ['Миналата година ние ___ в Гърция.', ['ходихме', 'ходим', 'ходете'], 'Last year we went to Greece.'],
        ['Ти ___ ли новия филм?', ['видя', 'видях', 'видяха'], 'Did you see the new film?'],
        ['Те ___ късно снощи.', ['пристигнаха', 'пристигна', 'пристигнахме'], 'They arrived late last night.'],
        ['Аз ___ хляб и мляко.', ['купих', 'купи', 'купиха'], 'I bought bread and milk.'],
        ['Тя ___ „благодаря“ и излезе.', ['каза', 'казах', 'казаха'], 'She said "thank you" and left.'],
      ] },
    { id: 'compare', t: 'Comparing: по-, най-', lv: 'A2',
      body: `<p>Put <b>по-</b> (more) or <b>най-</b> (most) in front, with a hyphen: <b>висок → по-висок → най-висок</b>. “Than” is <b>от</b> or <b>отколкото</b>: <b>по-висок от брат си</b>.</p>
<p>Adverbs work the same way: <b>добре → по-добре → най-добре</b>. The superlative usually takes the article: <b>най-високият връх</b>.</p>`,
      d: [
        ['Иван е ___ от брат си.', ['по-висок', 'най-висок', 'висок'], 'Ivan is taller than his brother.'],
        ['Това е ___ ресторант в града.', ['най-хубавият', 'по-хубавият', 'най-хубав'], 'This is the best restaurant in the city.'],
        ['Влакът е ___ от автобуса.', ['по-бърз', 'по-бързо', 'най-бързо'], 'The train is faster than the bus.'],
        ['Тя говори ___ от мен.', ['по-добре', 'по-добра', 'по-добър'], 'She speaks better than me.'],
        ['Кой е ___ връх в България?', ['най-високият', 'по-високият', 'високият'], 'Which is the highest peak in Bulgaria?'],
        ['Колкото по-рано, толкова ___.', ['по-добре', 'най-добре', 'добре'], 'The earlier, the better.'],
      ] },
    { id: 'imperative', t: 'Commands: ела, елате', lv: 'A2',
      body: `<p>The command has a singular and a plural or polite form: <b>чети / четете</b>, <b>говори / говорете</b>, <b>чакай / чакайте</b>. Irregular: <b>ела / елате</b> (come), <b>дай / дайте</b> (give), <b>яж / яжте</b> (eat).</p>
<p>Short pronouns follow a command: <b>Дай ми!</b> <b>Обади ми се!</b> With <b>не</b> they go before: <b>Не ми се обаждай.</b> For “do not”, use the imperfective verb: <b>Не се притеснявай!</b></p>`,
      d: [
        ['___ тук, моля!', ['Седнете', 'Седнахте', 'Седнем'], 'Sit here, please!'],
        ['___ ми солта, ако обичаш.', ['Дай', 'Даде', 'Давам'], 'Pass me the salt, please.'],
        ['Не ___, всичко ще е наред!', ['се притеснявай', 'се притеснявах', 'се притеснил'], 'Do not worry, everything will be fine!'],
        ['___ вратата, моля.', ['Затворете', 'Затворихте', 'Затворен'], 'Close the door, please.'],
        ['Деца, ___ да ядете!', ['елате', 'ела', 'елах'], 'Children, come and eat!'],
        ['Обади ___ се утре.', ['ми', 'мене', 'аз'], 'Call me tomorrow.'],
      ] },
    { id: 'aspect', t: 'Aspect: пиша and напиша', lv: 'B1',
      body: `<p>Most verbs come in pairs. The imperfective shows a process or a habit: <b>Всеки ден пиша писма.</b> The perfective shows one completed action: <b>Написах писмото.</b> = I wrote it, it is done.</p>
<p>A perfective present cannot stand alone: it needs <b>да</b>, <b>ще</b>, <b>ако</b> or <b>когато</b>: <b>Искам да напиша…</b>, <b>Ще напиша…</b> Pairs: <b>пиша / напиша, купувам / купя, казвам / кажа, идвам / дойда</b>.</p>`,
      d: [
        ['Всеки ден ___ по едно писмо.', ['пиша', 'напиша', 'напиших'], 'Every day I write a letter.'],
        ['Вчера ___ цялата книга.', ['прочетох', 'чета', 'прочета'], 'Yesterday I read the whole book.'],
        ['Когато бях малък, често ___ при баба.', ['ходех', 'отидох', 'отида'], 'When I was little, I often went to my grandmother\'s.'],
        ['Не мога да ___ ключовете си.', ['намеря', 'намерих', 'намерил'], 'I cannot find my keys.'],
        ['Докато ___ вечеря, той гледаше телевизия.', ['готвех', 'сготвих', 'сготвя'], 'While I was cooking dinner, he was watching TV.'],
        ['Купих билетите и после ___ на гарата.', ['отидох', 'отивам', 'отида'], 'I bought the tickets and then went to the station.'],
      ] },
    { id: 'imperfect', t: 'The imperfect: четях, ходех', lv: 'B1',
      body: `<p>The imperfect sets the scene: what was going on, or what used to happen. The aorist moves the story forward. <b>Валеше, когато излязох.</b> = It was raining when I went out.</p>
<table><tr><td>аз четях</td><td>ние четяхме</td></tr><tr><td>ти четеше</td><td>вие четяхте</td></tr><tr><td>той, тя четеше</td><td>те четяха</td></tr></table>
<p>Verbs in <b>-а-</b> keep it: <b>гледах, гледаше</b>. Verbs in <b>-и-</b> take <b>-ех</b> or <b>-ях</b>: <b>ходех, говорех, спях</b>.</p>`,
      d: [
        ['Когато бях дете, всяко лято ___ на село.', ['ходехме', 'ходим', 'ще ходим'], 'When I was a child, we went to the village every summer.'],
        ['Валеше, когато ___ от работа.', ['излязох', 'изляза', 'излизам'], 'It was raining when I left work.'],
        ['Докато четях, детето ___.', ['спеше', 'спи', 'спало'], 'While I was reading, the child was sleeping.'],
        ['Тогава ___ в София.', ['живеехме', 'живеем', 'ще живеем'], 'At that time we lived in Sofia.'],
        ['Той винаги ___ кафе без захар.', ['пиеше', 'изпи', 'пия'], 'He always drank coffee without sugar.'],
        ['Беше студено и ___ сняг.', ['валеше', 'вали', 'ще вали'], 'It was cold and snowing.'],
      ] },
    { id: 'dative', t: 'To me, to you: ми, ти, му', lv: 'B1',
      body: `<p>Indirect object pronouns mean “to me, to you…”: <b>Дадох му книгата.</b> = I gave him the book.</p>
<table><tr><td>ми</td><td>ти</td><td>му</td><td>ѝ</td><td>ни</td><td>ви</td><td>им</td></tr><tr><td>to me</td><td>to you</td><td>to him</td><td>to her</td><td>to us</td><td>to you</td><td>to them</td></tr></table>
<p>Many feelings use them: <b>Харесва ми.</b> = I like it. <b>Студено ми е.</b> = I am cold. <b>Мъчно ми е.</b> = I miss it, I feel sad. Note <b>ѝ</b> (her) has a grave accent to tell it from <b>и</b> (and).</p>`,
      d: [
        ['Харесва ___ този град.', ['ми', 'ме', 'аз'], 'I like this city.'],
        ['Дадох ___ книгата.', ['му', 'го', 'него'], 'I gave him the book.'],
        ['Студено ___ е.', ['ми', 'ме', 'мен'], 'I am cold.'],
        ['Какво ___ каза тя?', ['ти', 'те', 'теб'], 'What did she tell you?'],
        ['Обясних ___ всичко.', ['им', 'ги', 'те'], 'I explained everything to them.'],
        ['Мария е болна. Купих ___ лекарства.', ['ѝ', 'я', 'тя'], 'Maria is ill. I bought her some medicine.'],
      ] },
    { id: 'perfect', t: 'The perfect: съм писал', lv: 'B1',
      body: `<p><b>съм</b> + past participle in <b>-л</b> = “have done”. The participle shows gender and number.</p>
<table><tr><td>той е писал</td><td>тя е писала</td><td>то е писало</td><td>те са писали</td></tr></table>
<p>Use it for experience and for results that matter now: <b>Бил ли си в Рим?</b> = Have you been to Rome? <b>Не съм обядвал.</b> = I have not had lunch. For a time in the past (вчера, през 2010), use the aorist.</p>`,
      d: [
        ['Никога не ___ бил в Америка.', ['съм', 'сме', 'са'], 'I have never been to America.'],
        ['Ти ходил ли ___ в Рим?', ['си', 'съм', 'сте'], 'Have you been to Rome?'],
        ['Тя е ___ много книги.', ['прочела', 'прочел', 'прочели'], 'She has read many books.'],
        ['Те вече са ___.', ['пристигнали', 'пристигнал', 'пристигнала'], 'They have already arrived.'],
        ['Кой е ___ това?', ['написал', 'написа', 'напиша'], 'Who has written this?'],
        ['Не съм ___ още.', ['обядвал', 'обядвах', 'обядвам'], 'I have not had lunch yet.'],
      ] },
    { id: 'dacl', t: 'Instead of an infinitive: да', lv: 'B1',
      body: `<p>Where English uses “to do”, Bulgarian uses <b>да</b> + a full verb form: <b>Искам да отида.</b> = I want to go. <b>Искаш ли да дойдеш?</b> The verb changes for each person: <b>трябва да уча, трябва да учиш</b>.</p>
<p><b>че</b> introduces a fact: <b>Мисля, че е прав.</b> <b>за да</b> means “in order to”: <b>Дойдох, за да ти помогна.</b></p>`,
      d: [
        ['Искам ___ отида на кино.', ['да', 'че', 'ще'], 'I want to go to the cinema.'],
        ['Трябва ___ учиш повече.', ['да', 'за', 'че'], 'You must study more.'],
        ['Мисля, ___ е прав.', ['че', 'да', 'за'], 'I think that he is right.'],
        ['Можеш ли ___ ми помогнеш?', ['да', 'че', 'ще'], 'Can you help me?'],
        ['Ходих до магазина, ___ купя хляб.', ['за да', 'защото', 'че'], 'I went to the shop to buy bread.'],
        ['Обичам ___ чета вечер.', ['да', 'че', 'за'], 'I love reading in the evening.'],
      ] },
    { id: 'relative', t: 'Who and which: който, която', lv: 'B1',
      body: `<p>The relative word matches the noun it refers to.</p>
<table><tr><td>masculine</td><td>feminine</td><td>neuter</td><td>plural</td></tr><tr><td>който</td><td>която</td><td>което</td><td>които</td></tr></table>
<p><b>Мъжът, който говори…</b> <b>Жената, която видях…</b> <b>Градът, в който живея…</b> Always use a comma before it.</p>`,
      d: [
        ['Мъжът, ___ говори, е мой колега.', ['който', 'която', 'които'], 'The man who is speaking is my colleague.'],
        ['Жената, ___ видях, е лекарка.', ['която', 'който', 'което'], 'The woman I saw is a doctor.'],
        ['Детето, ___ плаче, е изгубено.', ['което', 'която', 'който'], 'The child who is crying is lost.'],
        ['Хората, ___ работят тук, са мили.', ['които', 'който', 'която'], 'The people who work here are nice.'],
        ['Книгата, за ___ ти говорих, е тази.', ['която', 'който', 'което'], 'This is the book I told you about.'],
        ['Градът, в ___ живея, е малък.', ['който', 'която', 'които'], 'The town I live in is small.'],
      ] },
    { id: 'cond', t: 'Would: бих', lv: 'B2',
      body: `<p><b>бих</b> + past participle = “would”.</p>
<table><tr><td>аз бих дошъл</td><td>ние бихме дошли</td></tr><tr><td>ти би дошъл</td><td>вие бихте дошли</td></tr><tr><td>той би дошъл, тя би дошла</td><td>те биха дошли</td></tr></table>
<p>It is also the polite way to ask: <b>Бихте ли ми помогнали?</b> = Could you help me? <b>Бих искал…</b> = I would like… In speech, unreal conditions often use <b>щях да</b> instead.</p>`,
      d: [
        ['Ако имах пари, ___ си купил къща.', ['бих', 'щях да', 'ще'], 'If I had money, I would buy a house.'],
        ['___ ли ми помогнали?', ['Бихте', 'Бих', 'Би'], 'Could you help me?'],
        ['Аз ___ дошъл, но съм болен.', ['бих', 'би', 'биха'], 'I would come, but I am ill.'],
        ['Ние бихме ___ с удоволствие.', ['отишли', 'отишъл', 'отиде'], 'We would go with pleasure.'],
        ['Ако бях на твое място, ___ приел.', ['бих', 'съм', 'ще'], 'If I were you, I would accept.'],
        ['Тя ___ искала да говори с вас.', ['би', 'бих', 'бихме'], 'She would like to speak with you.'],
      ] },
    { id: 'passive', t: 'The passive: се and съм + -н', lv: 'B2',
      body: `<p>Two passives. <b>се</b> + verb describes what is generally done: <b>Тук се говори английски.</b> = English is spoken here.</p>
<p><b>съм</b> + participle in <b>-н, -т</b> describes a result: <b>Къщата е построена преди сто години.</b> The participle agrees: <b>построен, построена, построено, построени</b>. The doer is introduced with <b>от</b>.</p>`,
      d: [
        ['Къщата е ___ преди сто години.', ['построена', 'построен', 'построено'], 'The house was built a hundred years ago.'],
        ['Тук ___ говори английски.', ['се', 'е', 'си'], 'English is spoken here.'],
        ['Писмото беше ___ вчера.', ['изпратено', 'изпратена', 'изпратен'], 'The letter was sent yesterday.'],
        ['Вратите ___ затварят в осем.', ['се', 'са', 'си'], 'The doors are closed at eight.'],
        ['Договорите бяха ___ от двете страни.', ['подписани', 'подписан', 'подписана'], 'The contracts were signed by both sides.'],
        ['Как ___ пише тази дума?', ['се', 'е', 'си'], 'How is this word spelled?'],
      ] },
    { id: 'pluperf', t: 'Had done: бях писал', lv: 'B2',
      body: `<p><b>бях</b> + past participle = “had done”, an action before another past action: <b>Когато пристигнах, влакът вече беше тръгнал.</b></p>
<table><tr><td>аз бях писал</td><td>ние бяхме писали</td></tr><tr><td>ти беше писал</td><td>вие бяхте писали</td></tr><tr><td>той беше писал, тя беше писала</td><td>те бяха писали</td></tr></table>`,
      d: [
        ['Когато пристигнах, влакът вече ___ тръгнал.', ['беше', 'ще', 'бях'], 'When I arrived, the train had already left.'],
        ['Бях ___ вечеря, преди да дойдат гостите.', ['сготвила', 'сготвих', 'сготвя'], 'I had cooked dinner before the guests came.'],
        ['Те бяха ___ къщата, преди да се оженят.', ['купили', 'купил', 'купиха'], 'They had bought the house before they got married.'],
        ['Не го познах, защото не го ___ виждал от години.', ['бях', 'бяхме', 'бяха'], 'I did not recognise him because I had not seen him for years.'],
        ['Тя ми каза, че ___ забравила ключовете си.', ['беше', 'бях', 'бяха'], 'She told me she had forgotten her keys.'],
        ['Ти ___ ли ял, преди да тръгнем?', ['беше', 'бях', 'бяхме'], 'Had you eaten before we left?'],
      ] },
    { id: 'doubling', t: 'Doubling: Мен ме е страх', lv: 'B2',
      body: `<p>When an object comes first, or is stressed, Bulgarian repeats it with a short pronoun: <b>Тази книга я прочетох за една нощ.</b> <b>На Мария ѝ подарих цветя.</b></p>
<p>With feeling expressions this is normal everyday speech: <b>Мен ме е страх.</b> <b>На мен ми харесва.</b> <b>Него го няма.</b> = He is not here.</p>`,
      d: [
        ['Мен ___ е страх.', ['ме', 'ми', 'аз'], 'I am afraid.'],
        ['На мен ___ харесва.', ['ми', 'ме', 'аз'], 'I like it.'],
        ['Тази книга ___ прочетох за една нощ.', ['я', 'го', 'ѝ'], 'I read this book in one night.'],
        ['На Мария ___ подарих цветя.', ['ѝ', 'я', 'му'], 'I gave Maria flowers.'],
        ['Него ___ няма вкъщи.', ['го', 'му', 'той'], 'He is not at home.'],
        ['На децата ___ е студено.', ['им', 'ги', 'ни'], 'The children are cold.'],
      ] },
    { id: 'renarr', t: 'The reported mood: бил, правел', lv: 'C1',
      body: `<p>Bulgarian shows whether you saw something or only heard about it. Seen: <b>Той беше в София.</b> Heard: <b>Той бил в София.</b> = He was in Sofia (I am told).</p>
<p>The reported forms look like the perfect without <b>е, са</b>: <b>той заминал, тя заминала, те заминали</b>. The imperfect gives <b>-ел</b>: <b>живеел, правел</b>. The future becomes <b>щял да</b>, and impersonally <b>щяло да</b>.</p>
<p>Folk tales are told this way: <b>Имало едно време един цар, който имал три дъщери.</b> News uses it to keep a distance: <b>Министърът подал оставка.</b></p>`,
      d: [
        ['Едно време имало един цар, който ___ три дъщери.', ['имал', 'имала', 'имали'], 'Once upon a time there was a king who had three daughters.'],
        ['Според съседите тя ___ за Испания.', ['заминала', 'заминал', 'заминали'], 'According to the neighbours, she has left for Spain.'],
        ['Казаха ми, че утре ___ да вали.', ['щяло', 'щял', 'щели'], 'They told me it would rain tomorrow.'],
        ['Той бил лекар и ___ в Пловдив.', ['живеел', 'живеела', 'живеели'], 'He was apparently a doctor and lived in Plovdiv.'],
        ['Децата ___ много уморени, така казват.', ['били', 'бил', 'била'], 'The children are apparently very tired, so they say.'],
        ['Пишат, че министърът ___ оставка.', ['подал', 'подала', 'подали'], 'They write that the minister has resigned.'],
      ] },
    { id: 'particip', t: 'Participles: -щ, -л, -н, -йки', lv: 'C1',
      body: `<p>Written Bulgarian packs information into participles.</p>
<table><tr><td>-щ</td><td>doing</td><td>нарастващ проблем = a growing problem</td></tr><tr><td>-л</td><td>having done</td><td>завършилите студенти = the students who graduated</td></tr><tr><td>-н, -т</td><td>done to</td><td>откраднатата кола = the stolen car</td></tr><tr><td>-йки</td><td>while doing</td><td>вървейки = while walking</td></tr></table>
<p>The first three are adjectives and agree with their noun. The <b>-йки</b> form never changes.</p>`,
      d: [
        ['Това е ___ проблем.', ['нарастващ', 'нарастваща', 'нарастващо'], 'This is a growing problem.'],
        ['___ кола беше синя.', ['Откраднатата', 'Откраднатият', 'Откраднатото'], 'The stolen car was blue.'],
        ['Хората, ___ в града, плащат повече.', ['живеещи', 'живееща', 'живеещ'], 'People living in the city pay more.'],
        ['___ по улицата, срещнах стар приятел.', ['Вървейки', 'Вървял', 'Вървящ'], 'Walking down the street, I met an old friend.'],
        ['Писмото, ___ от директора, пристигна вчера.', ['подписано', 'подписана', 'подписан'], 'The letter, signed by the director, arrived yesterday.'],
        ['Всички ___ студенти получиха дипломи.', ['завършили', 'завършил', 'завършила'], 'All the students who graduated got diplomas.'],
      ] },
    { id: 'vnoun', t: 'Verbal nouns: четене, пушене', lv: 'C1',
      body: `<p>Imperfective verbs make neuter nouns in <b>-не</b>: <b>чета → четене</b>, <b>пуша → пушене</b>, <b>ходя → ходене</b>. Perfective verbs make them in <b>-ане, -ене</b> too, especially in official style: <b>попълване, покачване</b>.</p>
<p>They take the article <b>-то</b>: <b>Пушенето е забранено.</b> They are the usual translation of English “-ing” as a noun: <b>Обичам ходенето по планината.</b></p>`,
      d: [
        ['___ на цигари е забранено.', ['Пушенето', 'Пушачът', 'Пушенията'], 'Smoking cigarettes is forbidden.'],
        ['Обичам ___ по планината.', ['ходенето', 'ходя', 'ходи'], 'I love walking in the mountains.'],
        ['___ на документите отне два часа.', ['Попълването', 'Попълни', 'Попълнен'], 'Filling in the documents took two hours.'],
        ['___ е майка на знанието.', ['Повторението', 'Повтарям', 'Повтори'], 'Repetition is the mother of knowledge.'],
        ['Без ___ няма успех.', ['учене', 'уча', 'учил'], 'Without studying there is no success.'],
        ['___ на цените изненада всички.', ['Покачването', 'Покачва', 'Покачен'], 'The rise in prices surprised everyone.'],
      ] },
    { id: 'futpast', t: 'Was going to: щях да', lv: 'C1',
      body: `<p><b>щях да</b> + present = “was going to”, the future seen from the past: <b>Щях да ти се обадя, но забравих.</b></p>
<table><tr><td>аз щях да</td><td>ние щяхме да</td></tr><tr><td>ти щеше да</td><td>вие щяхте да</td></tr><tr><td>той, тя щеше да</td><td>те щяха да</td></tr></table>
<p>In speech it is the usual way to say “would have”: <b>Ако знаеше, щеше да дойде.</b> = If he had known, he would have come.</p>`,
      d: [
        ['___ да ти се обадя, но забравих.', ['Щях', 'Ще', 'Бих'], 'I was going to call you, but I forgot.'],
        ['Ако знаеше, ___ да дойде.', ['щеше', 'щях', 'щяха'], 'If he had known, he would have come.'],
        ['Без теб ___ да се загубим.', ['щяхме', 'щеше', 'щях'], 'Without you we would have got lost.'],
        ['Те ___ да заминат, но валеше.', ['щяха', 'щеше', 'щяхме'], 'They were going to leave, but it was raining.'],
        ['Щях да ти кажа, ако ___.', ['знаех', 'знам', 'ще знам'], 'I would have told you if I had known.'],
        ['Влакът ___ да тръгне, когато стигнахме.', ['щеше', 'щяха', 'щях'], 'The train was about to leave when we got there.'],
      ] },
    { id: 'admir', t: 'Surprise: ти си бил!', lv: 'C2',
      body: `<p>The admirative shows surprise at something you have just discovered. It uses the reported forms, but in the present and with <b>е, са</b> left out only for the third person: <b>Ти си бил много добър готвач!</b> = Why, you are a really good cook! <b>Тя била омъжена!</b> = So she is married!</p>
<p>Typical openers: <b>Брей</b>, <b>Охо</b>, <b>Значи</b>. The tone, not the form, tells surprise from reporting.</p>`,
      d: [
        ['Ти ___ много добър готвач!', ['си бил', 'беше бил', 'щял'], 'Why, you are a really good cook!'],
        ['Охо, тя ___ омъжена!', ['била', 'бил', 'били'], 'Oh, so she is married!'],
        ['Какъв голям град ___!', ['бил', 'била', 'било'], 'What a big city it turns out to be!'],
        ['Значи вие ___ българи!', ['сте били', 'бил', 'била'], 'So you are Bulgarian!'],
        ['Брей, ___ вече десет часа!', ['станало', 'станал', 'станала'], 'Wow, it is already ten o\'clock!'],
        ['Тази торта ___ много вкусна!', ['била', 'бил', 'било'], 'This cake is really delicious!'],
      ] },
    { id: 'register', t: 'Register: from здрасти to уважаеми', lv: 'C2',
      body: `<p>Choose the words for the setting. With friends: <b>здрасти, кво става, мерси, айде, бе</b>. Neutral: <b>здравей, какво правиш, благодаря</b>. Formal: <b>уважаеми, благодаря за вниманието, моля, попълнете</b>.</p>
<p>In letters, polite <b>Вие, Ви, Вашият</b> are often capitalised. <b>Уважаеми</b> is masculine or plural, <b>Уважаема</b> feminine.</p>`,
      d: [
        ['___ за вниманието! (formal speech)', ['Благодаря', 'Мерси', 'Айде'], 'Thank you for your attention!'],
        ['___, какво става? (to a friend)', ['Здрасти', 'Уважаеми', 'Многоуважаеми'], 'Hi, what is up?'],
        ['Моля, ___ формуляра. (official notice)', ['попълнете', 'попълни го бе', 'попълвай де'], 'Please fill in the form.'],
        ['Кво ___? (to a friend)', ['става', 'ставате', 'ставаме'], 'What is up?'],
        ['Ще се радвам на ___ отговор. (formal letter)', ['Вашия', 'твоя бе', 'ваш де'], 'I look forward to your reply.'],
        ['___ госпожо Иванова,', ['Уважаема', 'Уважаеми', 'Уважаемо'], 'Dear Mrs Ivanova,'],
      ] },
  ],
  verbs: [
    ['съм', 'to be', ['съм', 'си', 'е', 'сме', 'сте', 'са'], ['бях', 'беше', 'беше', 'бяхме', 'бяхте', 'бяха']],
    ['имам', 'to have', ['имам', 'имаш', 'има', 'имаме', 'имате', 'имат'], ['имах', 'имаше', 'имаше', 'имахме', 'имахте', 'имаха']],
    ['знам', 'to know', ['знам', 'знаеш', 'знае', 'знаем', 'знаете', 'знаят'], ['знаех', 'знаеше', 'знаеше', 'знаехме', 'знаехте', 'знаеха']],
    ['искам', 'to want', ['искам', 'искаш', 'иска', 'искаме', 'искате', 'искат'], ['исках', 'иска', 'иска', 'искахме', 'искахте', 'искаха']],
    ['мога', 'to be able to', ['мога', 'можеш', 'може', 'можем', 'можете', 'могат'], ['можах', 'можа', 'можа', 'можахме', 'можахте', 'можаха']],
    ['правя', 'to do, to make', ['правя', 'правиш', 'прави', 'правим', 'правите', 'правят'], ['правих', 'прави', 'прави', 'правихме', 'правихте', 'правиха']],
    ['говоря', 'to speak', ['говоря', 'говориш', 'говори', 'говорим', 'говорите', 'говорят'], ['говорих', 'говори', 'говори', 'говорихме', 'говорихте', 'говориха']],
    ['чета', 'to read', ['чета', 'четеш', 'чете', 'четем', 'четете', 'четат'], ['четох', 'чете', 'чете', 'четохме', 'четохте', 'четоха']],
    ['пиша', 'to write', ['пиша', 'пишеш', 'пише', 'пишем', 'пишете', 'пишат'], ['писах', 'писа', 'писа', 'писахме', 'писахте', 'писаха']],
    ['ходя', 'to go, to walk (often)', ['ходя', 'ходиш', 'ходи', 'ходим', 'ходите', 'ходят'], ['ходих', 'ходи', 'ходи', 'ходихме', 'ходихте', 'ходиха']],
    ['ям', 'to eat', ['ям', 'ядеш', 'яде', 'ядем', 'ядете', 'ядат'], ['ядох', 'яде', 'яде', 'ядохме', 'ядохте', 'ядоха']],
    ['пия', 'to drink', ['пия', 'пиеш', 'пие', 'пием', 'пиете', 'пият'], ['пих', 'пи', 'пи', 'пихме', 'пихте', 'пиха']],
    ['живея', 'to live', ['живея', 'живееш', 'живее', 'живеем', 'живеете', 'живеят'], ['живях', 'живя', 'живя', 'живяхме', 'живяхте', 'живяха']],
    ['работя', 'to work', ['работя', 'работиш', 'работи', 'работим', 'работите', 'работят'], ['работих', 'работи', 'работи', 'работихме', 'работихте', 'работиха']],
    ['уча', 'to study, to learn', ['уча', 'учиш', 'учи', 'учим', 'учите', 'учат'], ['учих', 'учи', 'учи', 'учихме', 'учихте', 'учиха']],
    ['обичам', 'to love', ['обичам', 'обичаш', 'обича', 'обичаме', 'обичате', 'обичат'], ['обичах', 'обича', 'обича', 'обичахме', 'обичахте', 'обичаха']],
    ['спя', 'to sleep', ['спя', 'спиш', 'спи', 'спим', 'спите', 'спят'], ['спах', 'спа', 'спа', 'спахме', 'спахте', 'спаха']],
    ['пътувам', 'to travel', ['пътувам', 'пътуваш', 'пътува', 'пътуваме', 'пътувате', 'пътуват'], ['пътувах', 'пътува', 'пътува', 'пътувахме', 'пътувахте', 'пътуваха']],
    ['видя', 'to see (perf.)', ['видя', 'видиш', 'види', 'видим', 'видите', 'видят'], ['видях', 'видя', 'видя', 'видяхме', 'видяхте', 'видяха']],
    ['дам', 'to give (perf.)', ['дам', 'дадеш', 'даде', 'дадем', 'дадете', 'дадат'], ['дадох', 'даде', 'даде', 'дадохме', 'дадохте', 'дадоха']],
    ['дойда', 'to come (perf.)', ['дойда', 'дойдеш', 'дойде', 'дойдем', 'дойдете', 'дойдат'], ['дойдох', 'дойде', 'дойде', 'дойдохме', 'дойдохте', 'дойдоха']],
    ['отида', 'to go (perf.)', ['отида', 'отидеш', 'отиде', 'отидем', 'отидете', 'отидат'], ['отидох', 'отиде', 'отиде', 'отидохме', 'отидохте', 'отидоха']],
    ['кажа', 'to say (perf.)', ['кажа', 'кажеш', 'каже', 'кажем', 'кажете', 'кажат'], ['казах', 'каза', 'каза', 'казахме', 'казахте', 'казаха']],
    ['купя', 'to buy (perf.)', ['купя', 'купиш', 'купи', 'купим', 'купите', 'купят'], ['купих', 'купи', 'купи', 'купихме', 'купихте', 'купиха']],
    ['взема', 'to take (perf.)', ['взема', 'вземеш', 'вземе', 'вземем', 'вземете', 'вземат'], ['взех', 'взе', 'взе', 'взехме', 'взехте', 'взеха']],
    ['стана', 'to get up, to become (perf.)', ['стана', 'станеш', 'стане', 'станем', 'станете', 'станат'], ['станах', 'стана', 'стана', 'станахме', 'станахте', 'станаха']],
    ['разбера', 'to understand (perf.)', ['разбера', 'разбереш', 'разбере', 'разберем', 'разберете', 'разберат'], ['разбрах', 'разбра', 'разбра', 'разбрахме', 'разбрахте', 'разбраха']],
  ],
};
