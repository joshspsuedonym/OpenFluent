// OpenFluent grammar for Macedonian: topics with drills (A1 to C2) and verb tables. Same formats as grammar.js; loads with the course.
// The right answer comes first in every drill. Topic ids never change: progress refers to them.
// Macedonian has no infinitive, so verbs are listed in the 3rd person singular present, as in Macedonian dictionaries.
window.OL_GRAMMAR = window.OL_GRAMMAR || {};
window.OL_GRAMMAR.mk = {
  pron: ['јас', 'ти', 'тој / таа', 'ние', 'вие', 'тие'],
  pastNote: 'The past column shows the simple past you use for things you saw happen: the imperfect (зборував, одев) for imperfective verbs, the aorist (купив, дојдов) for perfective ones. Perfective verbs are used in the present only after да or ќе (ќе купам, сакам да дојдам).',
  topics: [
    { id: 'gender', t: 'Gender: овој, оваа, ова', lv: 'A1',
      body: `<p>The last letter usually shows the gender. A consonant is masculine (<b>овој град</b>), <b>-а</b> is feminine (<b>оваа куќа</b>), and <b>-о, -е</b> is neuter (<b>ова село, ова море</b>).</p>
<table><tr><td></td><td>masculine</td><td>feminine</td><td>neuter</td><td>plural</td></tr><tr><td>this</td><td>овој</td><td>оваа</td><td>ова</td><td>овие</td></tr><tr><td>that</td><td>тој</td><td>таа</td><td>тоа</td><td>тие</td></tr><tr><td>my</td><td>мој</td><td>моја</td><td>мое</td><td>мои</td></tr></table>
<p>Some feminine nouns end in a consonant: <b>ноќ, љубов, сол, пролет, есен</b>. Some masculine nouns end in <b>-о</b> or <b>-а</b>: <b>татко, дедо, колега, судија</b>.</p>`,
      d: [
        ['___ куќа е голема.', ['Оваа', 'Овој', 'Ова'], 'This house is big.'],
        ['___ град е убав.', ['Овој', 'Оваа', 'Ова'], 'This city is beautiful.'],
        ['___ село е мало.', ['Ова', 'Оваа', 'Овој'], 'This village is small.'],
        ['Ова е мојата ___.', ['сестра', 'брат', 'дете'], 'This is my sister.'],
        ['Ова е ___ татко.', ['мојот', 'мојата', 'моето'], 'This is my father.'],
        ['Беше долга ___.', ['ноќ', 'ден', 'лето'], 'It was a long night.'],
      ] },
    { id: 'article', t: 'The article: градот, куќата, селото', lv: 'A1',
      body: `<p>Macedonian has no word for "the". The article is added to the end of the noun.</p>
<table><tr><td></td><td>a</td><td>the</td><td>the (plural)</td></tr><tr><td>masculine</td><td>град</td><td>градот</td><td>градовите</td></tr><tr><td>feminine</td><td>куќа</td><td>куќата</td><td>куќите</td></tr><tr><td>neuter</td><td>село</td><td>селото</td><td>селата</td></tr></table>
<p>If an adjective comes first, the article goes on the adjective: <b>новиот ресторан, убавата куќа</b>. Masculine adjectives add <b>-иот</b>: <b>нов → новиот</b>.</p>
<p>There are two more sets: <b>-ов, -ва, -во</b> for something near you (<b>градов</b> "this town here") and <b>-он, -на, -но</b> for something far away (<b>градон</b> "that town over there").</p>`,
      d: [
        ['Каде е ___? (the station)', ['станицата', 'станицато', 'станицот'], 'Where is the station?'],
        ['___ е затворен. (the museum)', ['Музејот', 'Музејта', 'Музејто'], 'The museum is closed.'],
        ['___ е топло денес. (the sea)', ['Морето', 'Морета', 'Морот'], 'The sea is warm today.'],
        ['___ се скапи. (the shoes)', ['Чевлите', 'Чевлито', 'Чевлата'], 'The shoes are expensive.'],
        ['Ни се допаѓа ___ ресторан.', ['новиот', 'новото', 'новата'], 'We like the new restaurant.'],
        ['Децата се во ___. (the park)', ['паркот', 'парката', 'паркто'], 'The children are in the park.'],
      ] },
    { id: 'sum', t: 'To be: сум, си, е; не and нема', lv: 'A1',
      body: `<table><tr><td>јас</td><td>сум</td><td>ние</td><td>сме</td></tr><tr><td>ти</td><td>си</td><td>вие</td><td>сте</td></tr><tr><td>тој, таа, тоа</td><td>е</td><td>тие</td><td>се</td></tr></table>
<p>Put <b>не</b> before the verb to say "not": <b>Не сум гладен. Тој не е дома.</b></p>
<p>"There is" is <b>има</b>, and "there isn't" is <b>нема</b>: <b>Има леб. Нема млеко.</b> <b>Нема</b> never takes <b>не</b>.</p>`,
      d: [
        ['Јас ___ од Скопје.', ['сум', 'си', 'е'], 'I am from Skopje.'],
        ['Вие ___ многу љубезни.', ['сте', 'сме', 'се'], 'You are very kind.'],
        ['Тие ___ во Охрид.', ['се', 'сте', 'е'], 'They are in Ohrid.'],
        ['Ние ___ студенти.', ['сме', 'сте', 'сум'], 'We are students.'],
        ['Во фрижидерот ___ млеко.', ['нема', 'не', 'не е'], 'There is no milk in the fridge.'],
        ['Тој ___ дома.', ['не е', 'нема е', 'не сум'], 'He is not at home.'],
      ] },
    { id: 'present', t: 'The present tense', lv: 'A1',
      body: `<p>There are three groups, named after the vowel of the <b>тој</b> form. The <b>јас</b> form always ends in <b>-м</b>.</p>
<table><tr><td></td><td>чита (а)</td><td>јаде (е)</td><td>прави (и)</td></tr><tr><td>јас</td><td>читам</td><td>јадам</td><td>правам</td></tr><tr><td>ти</td><td>читаш</td><td>јадеш</td><td>правиш</td></tr><tr><td>тој, таа</td><td>чита</td><td>јаде</td><td>прави</td></tr><tr><td>ние</td><td>читаме</td><td>јадеме</td><td>правиме</td></tr><tr><td>вие</td><td>читате</td><td>јадете</td><td>правите</td></tr><tr><td>тие</td><td>читаат</td><td>јадат</td><td>прават</td></tr></table>
<p>One present covers "I read" and "I am reading". Pronouns are usually left out: <b>Читам книга.</b></p>`,
      d: [
        ['Јас ___ книга.', ['читам', 'чита', 'читаш'], 'I am reading a book.'],
        ['Ти ___ македонски многу добро.', ['зборуваш', 'зборувам', 'зборуваат'], 'You speak Macedonian very well.'],
        ['Тие ___ во Битола.', ['живеат', 'живее', 'живееме'], 'They live in Bitola.'],
        ['Ние ___ ручек.', ['правиме', 'правите', 'прават'], 'We are making lunch.'],
        ['Вие ___ кафе?', ['пиете', 'пиеме', 'пијат'], 'Are you drinking coffee?'],
        ['Таа ___ во банка.', ['работи', 'работам', 'работат'], 'She works in a bank.'],
      ] },
    { id: 'plural', t: 'Plural nouns: -и, -ови, -иња', lv: 'A1',
      body: `<p>Most masculine and feminine nouns take <b>-и</b>: <b>студент → студенти, жена → жени</b>. Short masculine nouns of one syllable usually take <b>-ови</b>: <b>град → градови, парк → паркови</b>.</p>
<p>Neuter <b>-о</b> becomes <b>-а</b>: <b>село → села</b>. Neuter <b>-е</b> usually becomes <b>-иња</b>: <b>куче → кучиња, момче → момчиња</b>.</p>
<table><tr><td>човек</td><td>луѓе</td></tr><tr><td>дете</td><td>деца</td></tr><tr><td>брат</td><td>браќа</td></tr><tr><td>рака</td><td>раце</td></tr><tr><td>нога</td><td>нозе</td></tr><tr><td>око, уво</td><td>очи, уши</td></tr></table>`,
      d: [
        ['Во градот има многу ___.', ['паркови', 'парки', 'парка'], 'There are many parks in the city.'],
        ['Овие ___ се многу убави.', ['села', 'селоа', 'сели'], 'These villages are very beautiful.'],
        ['Во дворот има три ___.', ['кучиња', 'кучи', 'кучета'], 'There are three dogs in the yard.'],
        ['Моите ___ се лекари.', ['пријатели', 'пријателови', 'пријатела'], 'My friends are doctors.'],
        ['Тие ___ се од Куманово.', ['луѓе', 'човекови', 'човеки'], 'Those people are from Kumanovo.'],
        ['Ги мијам ___.', ['рацете', 'раките', 'ракате'], 'I am washing my hands.'],
      ] },
    { id: 'pronobj', t: 'Object pronouns: ме, те, го, ја', lv: 'A1',
      body: `<p>Short object pronouns go right before the verb.</p>
<table><tr><td>me</td><td>ме</td><td>us</td><td>нè</td></tr><tr><td>you</td><td>те</td><td>you (plural)</td><td>ве</td></tr><tr><td>him, it</td><td>го</td><td>them</td><td>ги</td></tr><tr><td>her, it</td><td>ја</td><td></td><td></td></tr></table>
<p><b>Те сакам. Не го познавам. Ја гледам.</b> The long forms (<b>мене, тебе, него, неа, нас, вас, нив</b>) are for emphasis and after prepositions, and the short form stays: <b>Мене ме бара.</b></p>
<p><b>нè</b> (us) has a grave accent to tell it apart from <b>не</b> (not).</p>`,
      d: [
        ['Марија? Не ___ познавам.', ['ја', 'го', 'ги'], 'Maria? I do not know her.'],
        ['___ сакам.', ['Те', 'Ти', 'Тебе'], 'I love you.'],
        ['Каде се клучевите? Не ___ гледам.', ['ги', 'го', 'ја'], 'Where are the keys? I do not see them.'],
        ['Филмот? ___ гледав вчера.', ['Го', 'Ја', 'Ги'], 'The film? I watched it yesterday.'],
        ['Дали ___ слушате? (us)', ['нè', 'не', 'нас'], 'Can you hear us?'],
        ['Ќе ___ чекам пред киното. (you, plural)', ['ве', 'ви', 'вие'], 'I will wait for you in front of the cinema.'],
      ] },
    { id: 'doubling', t: 'Object doubling: го видов Марко', lv: 'A2',
      body: `<p>When the object is definite (a noun with the article, a name, or a pronoun), Macedonian repeats it with a short pronoun before the verb: <b>Го видов Марко. Ја прочитав книгата.</b></p>
<p>An indefinite object is not doubled: <b>Прочитав една книга. Купив леб.</b></p>
<p>Indirect objects with <b>на</b> are doubled too: <b>Му реков на Петар. Ѝ се јавив на Ана.</b></p>`,
      d: [
        ['___ видов Марко во градот.', ['Го', 'Ја', 'Ги'], 'I saw Marko in town.'],
        ['___ прочитав книгата за два дена.', ['Ја', 'Го', 'Ги'], 'I read the book in two days.'],
        ['Купив ___ леб.', ['еден', 'го', 'ја'], 'I bought a loaf of bread.'],
        ['Дали ___ знаеш Ана и Петар?', ['ги', 'го', 'ја'], 'Do you know Ana and Petar?'],
        ['___ реков на Петар да дојде.', ['Му', 'Го', 'Ѝ'], 'I told Petar to come.'],
        ['Сладоледот ___ изедоа децата.', ['го', 'ја', 'ги'], 'The children ate the ice cream.'],
      ] },
    { id: 'future', t: 'The future: ќе and нема да', lv: 'A2',
      body: `<p>Put <b>ќе</b> before the present form: <b>ќе одам, ќе дојдеш, ќе купиме</b>. <b>ќе</b> never changes.</p>
<p>The negative is <b>нема да</b> + present: <b>Нема да одам.</b> Short pronouns go between: <b>Ќе ти кажам. Нема да те чекам.</b></p>
<p>Perfective verbs are common after <b>ќе</b>: <b>ќе купам</b> (I will buy, once), <b>ќе купувам</b> (I will be buying, regularly).</p>`,
      d: [
        ['Утре ___ одам во Струга.', ['ќе', 'да', 'би'], 'Tomorrow I will go to Struga.'],
        ['Не можам вечерва, ___ да дојдам.', ['нема', 'не', 'не ќе'], 'I cannot tonight, I will not come.'],
        ['Ќе ___ кажам утре. (to you)', ['ти', 'те', 'тебе'], 'I will tell you tomorrow.'],
        ['Што ___ правите за викендот?', ['ќе', 'ќе да', 'нема'], 'What will you do at the weekend?'],
        ['Мислам дека ___ врне.', ['ќе', 'нема', 'да'], 'I think it will rain.'],
        ['Наскоро ___ имаме дете.', ['ќе', 'би', 'бев'], 'We will soon have a child.'],
      ] },
    { id: 'aorist', t: 'The aorist: купив, дојдов', lv: 'A2',
      body: `<p>For a finished action that you saw or took part in, use the aorist, usually of a perfective verb.</p>
<table><tr><td></td><td>купи</td><td>дојде</td></tr><tr><td>јас</td><td>купив</td><td>дојдов</td></tr><tr><td>ти</td><td>купи</td><td>дојде</td></tr><tr><td>тој, таа</td><td>купи</td><td>дојде</td></tr><tr><td>ние</td><td>купивме</td><td>дојдовме</td></tr><tr><td>вие</td><td>купивте</td><td>дојдовте</td></tr><tr><td>тие</td><td>купија</td><td>дојдоа</td></tr></table>
<p>The <b>ти</b> and <b>тој</b> forms are the same. Watch for <b>рече → реков</b>, <b>земе → зедов</b>, <b>отиде → отидов</b>.</p>`,
      d: [
        ['Вчера ___ нов телефон.', ['купив', 'купувам', 'ќе купам'], 'Yesterday I bought a new phone.'],
        ['Минатата недела ___ во Охрид. (ние)', ['отидовме', 'отидоа', 'одиме'], 'Last week we went to Ohrid.'],
        ['Тие ___ доцна навечер.', ['дојдоа', 'дојдовме', 'дојде'], 'They came late in the evening.'],
        ['Што ___ тој?', ['рече', 'реков', 'рекоа'], 'What did he say?'],
        ['Ти ли ја ___ вратата?', ['отвори', 'отворив', 'отворија'], 'Did you open the door?'],
        ['Ние ___ сè за еден час.', ['направивме', 'направивте', 'направија'], 'We did everything in an hour.'],
      ] },
    { id: 'imperfect', t: 'The imperfect: читав, одев', lv: 'A2',
      body: `<p>For an action that was going on, or that happened again and again, use the imperfect, usually of an imperfective verb.</p>
<table><tr><td></td><td>чита</td><td>оди</td></tr><tr><td>јас</td><td>читав</td><td>одев</td></tr><tr><td>ти</td><td>читаше</td><td>одеше</td></tr><tr><td>тој, таа</td><td>читаше</td><td>одеше</td></tr><tr><td>ние</td><td>читавме</td><td>одевме</td></tr><tr><td>вие</td><td>читавте</td><td>одевте</td></tr><tr><td>тие</td><td>читаа</td><td>одеа</td></tr></table>
<p><b>Кога бев мал, секое лето одевме на море.</b> <b>Додека готвев, тој читаше.</b> The verb "to be" has <b>бев, беше, беше, бевме, бевте, беа</b>.</p>`,
      d: [
        ['Кога бев мал, секое лето ___ на море.', ['одевме', 'отидовме', 'одиме'], 'When I was little, we went to the seaside every summer.'],
        ['Додека таа ___, јас готвев.', ['читаше', 'прочита', 'чита'], 'While she was reading, I was cooking.'],
        ['Порано тој ___ во Германија.', ['живееше', 'живее', 'живеевме'], 'He used to live in Germany.'],
        ['Бевме уморни, затоа што ___ цел ден.', ['работевме', 'работиме', 'работевте'], 'We were tired because we had worked all day.'],
        ['Тие секогаш ___.', ['доцнеа', 'доцнеше', 'доцнев'], 'They were always late.'],
        ['Што ___ ти кога се јавив?', ['правеше', 'правев', 'правеа'], 'What were you doing when I called?'],
      ] },
    { id: 'aspect', t: 'Aspect: купува or купи', lv: 'A2',
      body: `<p>Most verbs come in pairs. The imperfective is for a process or a habit, the perfective for one finished whole.</p>
<table><tr><td>imperfective</td><td>perfective</td></tr><tr><td>купува</td><td>купи</td></tr><tr><td>пишува</td><td>напише</td></tr><tr><td>чита</td><td>прочита</td></tr><tr><td>прави</td><td>направи</td></tr><tr><td>доаѓа</td><td>дојде</td></tr></table>
<p>A perfective verb cannot stand alone in the present: say <b>Секој ден купувам леб</b>, but <b>ќе купам</b>, <b>сакам да купам</b>, <b>штом ќе купам</b>.</p>`,
      d: [
        ['Секој ден ___ леб во оваа продавница.', ['купувам', 'купам', 'купив'], 'Every day I buy bread in this shop.'],
        ['Вчера ___ цело писмо за еден час.', ['напишав', 'пишувам', 'напишам'], 'Yesterday I wrote a whole letter in an hour.'],
        ['Сега ___ една интересна книга.', ['читам', 'прочитам', 'прочитав'], 'Now I am reading an interesting book.'],
        ['Сакам да ја ___ книгата до утре.', ['прочитам', 'прочитав', 'прочитал'], 'I want to finish reading the book by tomorrow.'],
        ['Обично ___ дома во шест.', ['доаѓам', 'дојдам', 'дојдов'], 'I usually come home at six.'],
        ['Штом ќе ___, јави ми се.', ['стигнеш', 'стигнуваш', 'стигна'], 'As soon as you arrive, call me.'],
      ] },
    { id: 'dative', t: 'To me, to you: ми, ти, му, ѝ', lv: 'A2',
      body: `<table><tr><td>to me</td><td>ми</td><td>to us</td><td>ни</td></tr><tr><td>to you</td><td>ти</td><td>to you (plural)</td><td>ви</td></tr><tr><td>to him</td><td>му</td><td>to them</td><td>им</td></tr><tr><td>to her</td><td>ѝ</td><td></td><td></td></tr></table>
<p>They go before the verb: <b>Ми се допаѓа. Ти треба помош? Му реков.</b> The long forms are <b>мене, тебе, нему, нејзе, нам, вам, ним</b>, and the short form stays with them: <b>Мене ми е студено.</b></p>
<p>With <b>на</b> + noun, the short form is still used: <b>Им реков на децата.</b></p>`,
      d: [
        ['___ се допаѓа Охрид. (to me)', ['Ми', 'Ме', 'Мене'], 'I like Ohrid.'],
        ['Ѝ подарив цвеќе на ___.', ['мајка ми', 'татко ми', 'брат ми'], 'I gave flowers to my mother.'],
        ['Дали ___ треба помош? (to you)', ['ти', 'те', 'тебе'], 'Do you need help?'],
        ['___ реков на децата да бидат тивки.', ['Им', 'Ги', 'Ни'], 'I told the children to be quiet.'],
        ['Кажи ___ ја вистината! (to us)', ['ни', 'нè', 'нас'], 'Tell us the truth!'],
        ['Мене ___ е студено.', ['ми', 'ме', 'мој'], 'I am cold.'],
      ] },
    { id: 'possess', t: 'Possession: мојот брат, мајка ми, на Ана', lv: 'A2',
      body: `<p>My, your and so on agree with the noun: <b>мој, моја, мое, мои</b>; <b>твој</b>; <b>негов</b> (his); <b>нејзин</b> (her); <b>наш</b>; <b>ваш</b>; <b>нивен</b> (their). With the article: <b>мојот брат, мојата куќа, нашите деца</b>.</p>
<p>With close family a short pronoun follows the noun: <b>мајка ми, татко ми, сестра ми, брат ти</b>.</p>
<p>"Ana's" is <b>на Ана</b>: <b>колата на Ана</b>. <b>свој</b> means "one's own": <b>Секој ја сака својата мајка.</b></p>`,
      d: [
        ['Ова е ___ куќа. (my)', ['мојата', 'мојот', 'моето'], 'This is my house.'],
        ['Каде е ___ ми?', ['мајка', 'мајката', 'мајкин'], 'Where is my mother?'],
        ['Колата ___ Ана е црвена.', ['на', 'со', 'за'], "Ana's car is red."],
        ['Петар и ___ сопруга живеат во Прилеп.', ['неговата', 'неговиот', 'неговото'], 'Petar and his wife live in Prilep.'],
        ['Ова се ___ деца. (our)', ['нашите', 'нашата', 'нашиот'], 'These are our children.'],
        ['Секој ја сака ___ мајка.', ['својата', 'својот', 'своето'], 'Everyone loves their own mother.'],
      ] },
    { id: 'compare', t: 'Comparing: поголем, најголем', lv: 'A2',
      body: `<p>Add <b>по-</b> for "more" and <b>нај-</b> for "most", written as one word: <b>голем → поголем → најголем</b>. The ending still agrees: <b>поголема куќа, поголемо село</b>.</p>
<p>"Than" is <b>од</b> before a noun or pronoun and <b>отколку</b> before other words: <b>Таа е повисока од мене. Денес е потопло отколку вчера.</b></p>
<p><b>многу → повеќе → најмногу</b>, <b>малку → помалку → најмалку</b>. The superlative usually takes the article: <b>најдобриот ресторан</b>.</p>`,
      d: [
        ['Скопје е ___ од Битола.', ['поголемо', 'поголем', 'поголема'], 'Skopje is bigger than Bitola.'],
        ['Ова е ___ ресторан во градот.', ['најдобриот', 'подобриот', 'најдобро'], 'This is the best restaurant in town.'],
        ['Мојот брат е ___ од мене.', ['повисок', 'највисок', 'висок'], 'My brother is taller than me.'],
        ['Денес е ___ отколку вчера.', ['потопло', 'потопол', 'најтопло'], 'It is warmer today than yesterday.'],
        ['Ова е ___ филм што сум го гледал.', ['најдосадниот', 'подосадниот', 'досаден'], 'This is the most boring film I have ever seen.'],
        ['Сега имам ___ време од порано.', ['помалку', 'најмалку', 'малку'], 'Now I have less time than before.'],
      ] },
    { id: 'prep', t: 'Prepositions: во, на, од, со, кај', lv: 'A2',
      body: `<p>Macedonian has no cases: nouns do not change after prepositions.</p>
<table><tr><td>во</td><td>in, inside: во Скопје, во собата</td></tr><tr><td>на</td><td>on, at, to: на масата, на море, на работа</td></tr><tr><td>од</td><td>from, of, than: од Англија</td></tr><tr><td>со</td><td>with: со шеќер</td></tr><tr><td>без</td><td>without: без шеќер</td></tr><tr><td>за</td><td>for, about: за тебе</td></tr><tr><td>кај</td><td>at someone's place, near: кај баба</td></tr><tr><td>до</td><td>to, until, next to: до утре</td></tr></table>`,
      d: [
        ['Живеам ___ Скопје.', ['во', 'на', 'кај'], 'I live in Skopje.'],
        ['Книгата е ___ масата.', ['на', 'во', 'од'], 'The book is on the table.'],
        ['Вечерва сме ___ баба.', ['кај', 'во', 'на'], "Tonight we are at grandma's."],
        ['Пијам кафе ___ шеќер.', ['без', 'од', 'до'], 'I drink coffee without sugar.'],
        ['Ова е подарок ___ тебе.', ['за', 'со', 'кај'], 'This is a present for you.'],
        ['Дојдов ___ Англија пред две години.', ['од', 'на', 'до'], 'I came from England two years ago.'],
      ] },
    { id: 'imperative', t: 'Commands: читај, читајте, немој', lv: 'B1',
      body: `<p>Verbs in <b>-а</b> add <b>-ј, -јте</b>: <b>чита → читај, читајте</b>. Verbs in <b>-е</b> and <b>-и</b> use <b>-и, -ете</b>: <b>јаде → јади, јадете</b>; <b>дојде → дојди, дојдете</b>; <b>прави → прави, правете</b>.</p>
<p>Short pronouns come after a command: <b>Дај ми! Кажи ми го!</b></p>
<p>To forbid, use <b>немој / немојте да</b>: <b>Немој да доцниш!</b> or <b>не</b> + imperfective: <b>Не викај!</b></p>`,
      d: [
        ['___ ми ја солта, те молам.', ['Дај', 'Даваш', 'Дава'], 'Pass me the salt, please.'],
        ['Деца, ___ ја вратата!', ['затворете', 'затвори', 'затвораат'], 'Children, close the door!'],
        ['___ да доцниш утре.', ['Немој', 'Немојте', 'Не'], 'Do not be late tomorrow.'],
        ['___ кај нас во сабота! (вие)', ['Дојдете', 'Дојди', 'Дојдеме'], 'Come to our place on Saturday!'],
        ['Повелете, ___! (вие)', ['седнете', 'седни', 'седнат'], 'Please, sit down!'],
        ['___ ми што се случи.', ['Кажи', 'Кажува', 'Кажав'], 'Tell me what happened.'],
      ] },
    { id: 'dacon', t: 'No infinitive: сакам да одам', lv: 'B1',
      body: `<p>Macedonian has no infinitive. Where English says "to go", Macedonian says <b>да</b> + a present form that agrees with the subject: <b>Сакам да одам. Сакаш да одиш. Морам да работам.</b></p>
<p>The subject of the second verb can be different: <b>Сакам ти да дојдеш</b> (I want you to come).</p>
<p>The negative is <b>да не</b>: <b>Подобро да не одиме.</b></p>`,
      d: [
        ['Сакам ___ одам дома.', ['да', 'ќе', 'дека'], 'I want to go home.'],
        ['Морам да ___ утре рано.', ['станам', 'станува', 'станав'], 'I have to get up early tomorrow.'],
        ['Можеш ли да ми ___?', ['помогнеш', 'помогнам', 'помогна'], 'Can you help me?'],
        ['Сакам ти да ___ со нас.', ['дојдеш', 'дојдам', 'дојде'], 'I want you to come with us.'],
        ['Почнав ___ учам македонски.', ['да', 'ќе', 'за'], 'I started learning Macedonian.'],
        ['Те молам, ___ доцниш.', ['да не', 'не да', 'да нема'], 'Please do not be late.'],
      ] },
    { id: 'perfect', t: 'The perfect: сум бил, имам видено', lv: 'B1',
      body: `<p>The <b>-л</b> form changes for gender and number: <b>бил, била, било, биле</b>; <b>видел, видела, виделе</b>.</p>
<p>With <b>сум</b> it makes a past without a fixed moment: <b>Сум бил во Лондон. Си била ли во Охрид?</b> In the third person there is no <b>е</b>: <b>Таа никогаш не била на море.</b></p>
<p>The <b>има</b> perfect uses one fixed form in <b>-но, -то</b> and stresses experience or result: <b>Имам видено. Имаме прочитано сè.</b></p>`,
      d: [
        ['Дали некогаш ___ во Лондон?', ['си бил', 'бил си', 'си бев'], 'Have you ever been to London?'],
        ['Тој филм го ___ гледано три пати.', ['имам', 'сум', 'бев'], 'I have seen that film three times.'],
        ['Ние ___ јаделе тавче гравче.', ['сме', 'имаме', 'сте'], 'We have eaten tavče gravče.'],
        ['Таа никогаш не ___ на море.', ['била', 'бил', 'биле'], 'She has never been to the seaside.'],
        ['Веќе имам ___ за тоа.', ['слушнато', 'слушнал', 'слушав'], 'I have already heard about that.'],
        ['Каде ___ досега? (ти, f.)', ['си била', 'си бил', 'сум била'], 'Where have you been until now?'],
      ] },
    { id: 'cond', t: 'If: ако, да, би', lv: 'B1',
      body: `<p>A real condition uses <b>ако</b> + present, often with <b>ќе</b>: <b>Ако врне, ќе останам дома.</b></p>
<p>For something imagined, use <b>ако</b> or <b>да</b> + imperfect, and <b>би</b> + the <b>-л</b> form: <b>Ако имав пари, би купил стан.</b></p>
<p>For the past, <b>ќе</b> + imperfect is very common: <b>Да знаев, ќе дојдев порано.</b></p>
<p>Polite wishes: <b>Би сакал / би сакала едно кафе.</b></p>`,
      d: [
        ['Ако ___, ќе останеме дома.', ['врне', 'врнеше', 'би врнело'], 'If it rains, we will stay at home.'],
        ['___ сакал едно кафе, ве молам.', ['Би', 'Ќе', 'Бил'], 'I would like a coffee, please.'],
        ['Ако ___ повеќе пари, би патувал.', ['имав', 'ќе имам', 'имал'], 'If I had more money, I would travel.'],
        ['Да знаев, ќе ___ порано.', ['дојдев', 'дојдам', 'дојдов'], 'If I had known, I would have come earlier.'],
        ['Што би ___ на мое место? (ти, m.)', ['направил', 'направи', 'направив'], 'What would you do in my place?'],
        ['Ако ми се јавиш, ___ ти кажам.', ['ќе', 'би', 'да'], 'If you call me, I will tell you.'],
      ] },
    { id: 'relative', t: 'Who, which: што, кој, чиј', lv: 'B1',
      body: `<p><b>што</b> is the most common word for "who, which, that" and never changes: <b>човекот што седи, книгата што ја читам</b>. The object is still doubled: <b>ја читам</b>.</p>
<p><b>кој, која, кое, кои</b> (often <b>којшто</b>) agree with the noun and are used after prepositions: <b>луѓето со кои работам, човекот за кого ти зборував</b>.</p>
<p><b>чиј, чија, чие, чии</b> means "whose" and agrees with what is owned. "Where" is <b>каде што</b>.</p>`,
      d: [
        ['Ова е човекот ___ ти кажував.', ['за кого', 'кого', 'кој'], 'This is the man I was telling you about.'],
        ['Книгата што ___ читам е одлична.', ['ја', 'го', 'ги'], 'The book I am reading is excellent.'],
        ['Градот ___ сум роден е мал.', ['каде што', 'што', 'кој'], 'The town where I was born is small.'],
        ['Девојката ___ седи до прозорецот е моја сестра.', ['што', 'каде', 'чија'], 'The girl sitting by the window is my sister.'],
        ['Соседот ___ куче лае цела ноќ се пресели.', ['чие', 'чиј', 'чија'], 'The neighbour whose dog barks all night has moved.'],
        ['Луѓето со ___ работам се многу пријатни.', ['кои', 'кој', 'која'], 'The people I work with are very pleasant.'],
      ] },
    { id: 'reported', t: 'Reported speech: дека, дали, да', lv: 'B1',
      body: `<p><b>дека</b> = that: <b>Рече дека ќе дојде.</b> <b>дали</b> = whether: <b>Ме праша дали сум гладен.</b> <b>да</b> is for requests and orders: <b>Ми рече да почекам.</b></p>
<p>The tense usually stays as it was said: "I will come" → <b>рече дека ќе дојде</b>.</p>`,
      d: [
        ['Тој рече ___ ќе дојде подоцна.', ['дека', 'дали', 'да'], 'He said he would come later.'],
        ['Ме праша ___ сум гладен.', ['дали', 'дека', 'да'], 'She asked me whether I was hungry.'],
        ['Мајка ми рече ___ се облечам потопло.', ['да', 'дека', 'дали'], 'My mother told me to dress more warmly.'],
        ['Не знам ___ е тоа вистина.', ['дали', 'да', 'што'], 'I do not know whether that is true.'],
        ['Ми кажаа дека возот ___ доцни.', ['ќе', 'би', 'да'], 'They told me the train would be late.'],
        ['Ве молам ___ почекате.', ['да', 'дека', 'дали'], 'Please wait.'],
      ] },
    { id: 'vocative', t: 'Calling someone: Петре! Ано! господине!', lv: 'B1',
      body: `<p>When you call or address someone, nouns can take a special form. Masculine nouns add <b>-е</b> (or <b>-у</b>): <b>Петар → Петре, господин → господине, брат → брате, другар → другаре</b>. Feminine <b>-а</b> becomes <b>-о</b>: <b>Ана → Ано, мајка → мајко, госпоѓа → госпоѓо</b>.</p>
<p>In everyday city speech many names stay as they are, but the form is normal in letters, songs and with family words. The article is never used when you call someone.</p>`,
      d: [
        ['Добро утро, ___ Петровски!', ['господине', 'господинот', 'господинов'], 'Good morning, Mr Petrovski!'],
        ['___, дојди овде!', ['Петре', 'Петарот', 'Петаре'], 'Petar, come here!'],
        ['Каде си, ___?', ['брате', 'братот', 'браќа'], 'Where are you, brother?'],
        ['Благодарам, ___!', ['госпоѓо', 'госпоѓата', 'госпоѓи'], 'Thank you, madam!'],
        ['___, ти благодарам за сè.', ['Мајко', 'Мајката', 'Мајки'], 'Mother, thank you for everything.'],
        ['Здраво, ___!', ['другаре', 'другарот', 'другарови'], 'Hello, mate!'],
      ] },
    { id: 'renarr', t: 'Things you did not see: заминал, живеел', lv: 'B2',
      body: `<p>Macedonian shows whether you saw something yourself. For what you witnessed, use the aorist or imperfect: <b>Тој замина вчера.</b> For what you only heard about, use the <b>-л</b> form without <b>е</b> in the third person: <b>Тој заминал вчера</b> (he left yesterday, I am told).</p>
<p>The same form shows surprise at something you have just found out: <b>Ти си бил во болница!</b> Fairy tales use it too: <b>Си живеел еднаш еден цар.</b></p>
<p>The pluperfect, "had done", is <b>беше</b> + the <b>-л</b> form: <b>Тие веќе беа заминале.</b></p>`,
      d: [
        ['Наводно, тој ___ во Америка.', ['заминал', 'заминала', 'заминале'], 'He has apparently gone to America.'],
        ['Си ___ еднаш една царица.', ['живеела', 'живеел', 'живееле'], 'Once upon a time there lived a queen.'],
        ['Ти си ___ во болница? Не знаев! (m.)', ['бил', 'беше', 'бев'], 'So you were in hospital? I did not know!'],
        ['Јас бев таму: тој ___ точно во пет.', ['дојде', 'дошол', 'дојдел'], 'I was there: he came at exactly five.'],
        ['Кога стигнавме, тие веќе ___ заминале.', ['беа', 'се', 'сме'], 'When we arrived, they had already left.'],
        ['Соседите ___ продале куќата, ми кажаа.', ['ја', 'го', 'ги'], 'The neighbours have sold the house, I was told.'],
      ] },
    { id: 'passive', t: 'Passive: се продава, е напишано', lv: 'B2',
      body: `<p>The most common passive uses <b>се</b>: <b>Станот се продава. Тука се зборува англиски.</b></p>
<p>The other uses <b>е, беше, бил</b> + a participle in <b>-н</b> or <b>-т</b>, which agrees like an adjective: <b>Музејот е отворен. Писмата беа напишани. Мостот бил изграден.</b></p>
<p>In formal writing the doer is introduced with <b>од</b> or <b>од страна на</b>.</p>`,
      d: [
        ['Овој стан ___ продава.', ['се', 'е', 'ги'], 'This flat is for sale.'],
        ['Музејот е ___ од девет до пет.', ['отворен', 'отворена', 'отворено'], 'The museum is open from nine to five.'],
        ['Писмата беа ___ на рака.', ['напишани', 'напишано', 'напишана'], 'The letters were written by hand.'],
        ['Во Македонија ___ пие многу кафе.', ['се', 'е', 'си'], 'A lot of coffee is drunk in Macedonia.'],
        ['Мостот бил ___ во петнаесеттиот век.', ['изграден', 'изградена', 'изградени'], 'The bridge was built in the fifteenth century.'],
        ['Одлуката е донесена ___ страна на владата.', ['од', 'со', 'за'], 'The decision was made by the government.'],
      ] },
    { id: 'verbal', t: 'Doing, done: одејќи, скршен, пушење', lv: 'B2',
      body: `<p>The adverb in <b>-јќи</b> means "while doing" or "by doing". It never changes and is made from imperfective verbs: <b>читајќи, одејќи, зборувајќи</b>.</p>
<p>The verbal adjective in <b>-н, -т</b> agrees with its noun: <b>скршена чаша, изгубено куче, прочитани книги</b>.</p>
<p>The verbal noun in <b>-ње</b> is neuter: <b>читање, пушење, пливањето</b>.</p>`,
      d: [
        ['___ по улицата, го сретнав Петар.', ['Одејќи', 'Одеше', 'Одам'], 'Walking down the street, I met Petar.'],
        ['Таа учи англиски ___ филмови.', ['гледајќи', 'гледаше', 'гледана'], 'She learns English by watching films.'],
        ['Најдов ___ куче во паркот.', ['изгубено', 'изгубен', 'изгубена'], 'I found a lost dog in the park.'],
        ['___ е забрането.', ['Пушењето', 'Пушејќи', 'Пушен'], 'Smoking is forbidden.'],
        ['Чашата е ___.', ['скршена', 'скршен', 'скршено'], 'The glass is broken.'],
        ['___ се, излеговме надвор.', ['Смеејќи', 'Смееше', 'Смеам'], 'Laughing, we went outside.'],
      ] },
    { id: 'numbers', t: 'Numbers: два, две, двајца', lv: 'C1',
      body: `<p><b>два</b> goes with masculine nouns, <b>две</b> with feminine and neuter: <b>два града, две сестри, две јаболка</b>.</p>
<p>For men or mixed groups of people there are special forms: <b>двајца, тројца, четворица, петмина</b>: <b>двајца браќа, тројца студенти</b>. With the article: <b>двајцата, двете</b>.</p>
<p>In careful style, masculine things after a number take <b>-а</b>: <b>два молива, пет стола</b>. Ordinals agree like adjectives: <b>прв, втор, трет</b>; <b>третиот кат</b>.</p>`,
      d: [
        ['Имам ___ сестри.', ['две', 'два', 'двајца'], 'I have two sisters.'],
        ['Тие ___ се браќа.', ['двајца', 'две', 'двете'], 'Those two are brothers.'],
        ['Купив ___ јаболка.', ['две', 'два', 'двајца'], 'I bought two apples.'],
        ['Ова е мојот ___ пат во Македонија.', ['втор', 'две', 'двајца'], 'This is my second time in Macedonia.'],
        ['Живееме на ___ кат.', ['третиот', 'тројца', 'трите'], 'We live on the third floor.'],
        ['Двете ___ се многу слични.', ['сестри', 'браќа', 'брата'], 'The two sisters are very alike.'],
      ] },
    { id: 'clitics', t: 'Pronoun order: ми го даде', lv: 'C1',
      body: `<p>When there are two short pronouns, "to whom" comes before "what": <b>ми го, ти ја, му ги, ни го</b>.</p>
<p>They go before an ordinary verb, after <b>не</b> and <b>ќе</b>: <b>Ми го даде. Не ми го кажа. Ќе ти ја донесам.</b></p>
<p>After a command or a <b>-јќи</b> form they follow the verb: <b>Дај ми го! Давајќи му го.</b></p>`,
      d: [
        ['Книгата? ___ ја даде вчера. (to me)', ['Ми', 'Ме', 'Мене'], 'The book? He gave it to me yesterday.'],
        ['Дај ___ го клучот!', ['ми', 'ме', 'мене'], 'Give me the key!'],
        ['Не ___ го кажа тоа.', ['ми', 'го', 'ме'], 'He did not tell me that.'],
        ['Ќе ___ ја донесам торбата утре. (to you)', ['ти', 'те', 'твоја'], 'I will bring you the bag tomorrow.'],
        ['Писмото ___ го испратив на Ана.', ['ѝ', 'ја', 'ги'], 'I sent the letter to Ana.'],
        ['Парите? ___ ги вратив на браќата.', ['Им', 'Ги', 'Ни'], 'The money? I gave it back to the brothers.'],
      ] },
    { id: 'kepast', t: 'Would: ќе одевме, ќе дојдев', lv: 'C2',
      body: `<p><b>ќе</b> + imperfect has three uses.</p>
<p>A habit in the past: <b>Секое лето ќе одевме кај баба</b> (we would go).</p>
<p>Something that did not happen: <b>Ќе дојдев, ама бев болен</b> (I would have come). With <b>да</b> + imperfect for "if": <b>Да знаев, ќе ти кажев.</b></p>
<p>The future seen from the past: <b>Рече дека ќе дојде.</b> Do not mix <b>би</b> with the imperfect: <b>би дошол</b> or <b>ќе дојдев</b>, never <i>би дојдев</i>.</p>`,
      d: [
        ['Како деца, секоја сабота ќе ___ кај баба.', ['одевме', 'одиме', 'отидовме'], "As children, we would go to grandma's every Saturday."],
        ['Ќе ___, ама бев болен.', ['дојдев', 'дојдам', 'дојдов'], 'I would have come, but I was ill.'],
        ['Да имавме време, ќе се ___ на Пелистер.', ['качевме', 'качиме', 'качивме'], 'If we had had time, we would have climbed Pelister.'],
        ['Рече дека ___ дојде во осум.', ['ќе', 'би', 'да'], 'He said he would come at eight.'],
        ['Без тебе ___ се изгубев.', ['ќе', 'би', 'да'], 'Without you I would have got lost.'],
        ['Таа ќе ___ со часови покрај прозорецот.', ['седеше', 'седна', 'седнав'], 'She would sit by the window for hours.'],
      ] },
    { id: 'register', t: 'Register: formal, neutral, colloquial', lv: 'C2',
      body: `<p>Formal Macedonian uses <b>Вие</b> (with a capital in letters), <b>би</b> for politeness and set openings: <b>Почитуван господине, Почитувана госпоѓо</b>. Official letters often use <b>ние</b>: <b>Ве молиме, Ве известуваме</b>.</p>
<p>Colloquial speech is full of Turkish words and little particles: <b>муабет</b> (chat), <b>ич</b> (not at all), <b>ќеф</b> (pleasure), <b>бе, ма, де, ајде</b>.</p>
<p>Know both, and use the colloquial words only with friends.</p>`,
      d: [
        ['___ господине Петровски,', ['Почитуван', 'Почитувана', 'Почитувано'], 'Dear Mr Petrovski,'],
        ['Ние Ве ___ да ни одговорите до петок.', ['молиме', 'молам', 'моли'], 'We kindly ask you to reply by Friday.'],
        ['Ајде на ___ во кафеана! (colloquial: a chat)', ['муабет', 'говор', 'излагање'], "Let's go for a chat in the café!"],
        ['Би ___ да Ве замолам за една услуга. (m.)', ['сакал', 'сакам', 'сака'], 'I would like to ask you a favour.'],
        ['___ не ме интересира! (colloquial: not at all)', ['Ич', 'Нема', 'Бидејќи'], 'I am not interested at all!'],
        ['Дали би можеле ___ испратите документот?', ['да ми го', 'ми да го', 'да го ми'], 'Could you send me the document?'],
      ] },
  ],
  verbs: [
    ['е', 'to be', ['сум', 'си', 'е', 'сме', 'сте', 'се'], ['бев', 'беше', 'беше', 'бевме', 'бевте', 'беа']],
    ['има', 'to have', ['имам', 'имаш', 'има', 'имаме', 'имате', 'имаат'], ['имав', 'имаше', 'имаше', 'имавме', 'имавте', 'имаа']],
    ['сака', 'to want, to love', ['сакам', 'сакаш', 'сака', 'сакаме', 'сакате', 'сакаат'], ['сакав', 'сакаше', 'сакаше', 'сакавме', 'сакавте', 'сакаа']],
    ['може', 'to be able to', ['можам', 'можеш', 'може', 'можеме', 'можете', 'можат'], ['можев', 'можеше', 'можеше', 'можевме', 'можевте', 'можеа']],
    ['мора', 'to have to', ['морам', 'мораш', 'мора', 'мораме', 'морате', 'мораат'], ['морав', 'мораше', 'мораше', 'моравме', 'моравте', 'мораа']],
    ['знае', 'to know', ['знам', 'знаеш', 'знае', 'знаеме', 'знаете', 'знаат'], ['знаев', 'знаеше', 'знаеше', 'знаевме', 'знаевте', 'знаеја']],
    ['прави', 'to do, to make', ['правам', 'правиш', 'прави', 'правиме', 'правите', 'прават'], ['правев', 'правеше', 'правеше', 'правевме', 'правевте', 'правеа']],
    ['зборува', 'to speak', ['зборувам', 'зборуваш', 'зборува', 'зборуваме', 'зборувате', 'зборуваат'], ['зборував', 'зборуваше', 'зборуваше', 'зборувавме', 'зборувавте', 'зборуваа']],
    ['оди', 'to go', ['одам', 'одиш', 'оди', 'одиме', 'одите', 'одат'], ['одев', 'одеше', 'одеше', 'одевме', 'одевте', 'одеа']],
    ['доаѓа', 'to come', ['доаѓам', 'доаѓаш', 'доаѓа', 'доаѓаме', 'доаѓате', 'доаѓаат'], ['доаѓав', 'доаѓаше', 'доаѓаше', 'доаѓавме', 'доаѓавте', 'доаѓаа']],
    ['јаде', 'to eat', ['јадам', 'јадеш', 'јаде', 'јадеме', 'јадете', 'јадат'], ['јадев', 'јадеше', 'јадеше', 'јадевме', 'јадевте', 'јадеа']],
    ['пие', 'to drink', ['пијам', 'пиеш', 'пие', 'пиеме', 'пиете', 'пијат'], ['пиев', 'пиеше', 'пиеше', 'пиевме', 'пиевте', 'пиеја']],
    ['живее', 'to live', ['живеам', 'живееш', 'живее', 'живееме', 'живеете', 'живеат'], ['живеев', 'живееше', 'живееше', 'живеевме', 'живеевте', 'живееја']],
    ['спие', 'to sleep', ['спијам', 'спиеш', 'спие', 'спиеме', 'спиете', 'спијат'], ['спиев', 'спиеше', 'спиеше', 'спиевме', 'спиевте', 'спиеја']],
    ['работи', 'to work', ['работам', 'работиш', 'работи', 'работиме', 'работите', 'работат'], ['работев', 'работеше', 'работеше', 'работевме', 'работевте', 'работеа']],
    ['учи', 'to learn, to study', ['учам', 'учиш', 'учи', 'учиме', 'учите', 'учат'], ['учев', 'учеше', 'учеше', 'учевме', 'учевте', 'учеа']],
    ['чита', 'to read', ['читам', 'читаш', 'чита', 'читаме', 'читате', 'читаат'], ['читав', 'читаше', 'читаше', 'читавме', 'читавте', 'читаа']],
    ['пишува', 'to write', ['пишувам', 'пишуваш', 'пишува', 'пишуваме', 'пишувате', 'пишуваат'], ['пишував', 'пишуваше', 'пишуваше', 'пишувавме', 'пишувавте', 'пишуваа']],
    ['гледа', 'to watch, to look', ['гледам', 'гледаш', 'гледа', 'гледаме', 'гледате', 'гледаат'], ['гледав', 'гледаше', 'гледаше', 'гледавме', 'гледавте', 'гледаа']],
    ['дава', 'to give', ['давам', 'даваш', 'дава', 'даваме', 'давате', 'даваат'], ['давав', 'даваше', 'даваше', 'дававме', 'дававте', 'даваа']],
    ['купи', 'to buy (once)', ['купам', 'купиш', 'купи', 'купиме', 'купите', 'купат'], ['купив', 'купи', 'купи', 'купивме', 'купивте', 'купија']],
    ['направи', 'to do, to make (once)', ['направам', 'направиш', 'направи', 'направиме', 'направите', 'направат'], ['направив', 'направи', 'направи', 'направивме', 'направивте', 'направија']],
    ['дојде', 'to come (once), to arrive', ['дојдам', 'дојдеш', 'дојде', 'дојдеме', 'дојдете', 'дојдат'], ['дојдов', 'дојде', 'дојде', 'дојдовме', 'дојдовте', 'дојдоа']],
    ['отиде', 'to go (once)', ['отидам', 'отидеш', 'отиде', 'отидеме', 'отидете', 'отидат'], ['отидов', 'отиде', 'отиде', 'отидовме', 'отидовте', 'отидоа']],
    ['види', 'to see', ['видам', 'видиш', 'види', 'видиме', 'видите', 'видат'], ['видов', 'виде', 'виде', 'видовме', 'видовте', 'видоа']],
    ['рече', 'to say', ['речам', 'речеш', 'рече', 'речеме', 'речете', 'речат'], ['реков', 'рече', 'рече', 'рековме', 'рековте', 'рекоа']],
    ['земе', 'to take', ['земам', 'земеш', 'земе', 'земеме', 'земете', 'земат'], ['зедов', 'зеде', 'зеде', 'зедовме', 'зедовте', 'зедоа']],
    ['даде', 'to give (once)', ['дадам', 'дадеш', 'даде', 'дадеме', 'дадете', 'дадат'], ['дадов', 'даде', 'даде', 'дадовме', 'дадовте', 'дадоа']],
  ],
};
