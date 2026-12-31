// OpenFluent: Macedonian course (CEFR A1 to C2). This file holds units 1–10 (A1).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Macedonian word order', '~another correct sentence']
// Story:    { title, lines: [[speaker, Macedonian, English]], q: [[question, [right answer, wrong, wrong]]] }
// Verbs have no infinitive in Macedonian: they are listed in the он / она form, as in dictionaries (чита = to read).
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.mk = {
  id: 'mk',
  name: 'Macedonian',
  native: 'Македонски',
  color: '#a8320f',
  tts: ['mk-MK', 'mk', 'bg-BG', 'bg'],
  script: 'cyr',
  keys: 'а б в г д ѓ е ж з ѕ и ј к л љ м н њ о п р с т ќ у ф х ц ч џ ш ѐ ѝ'.split(' '),
  units: [],
  gloss: {},
  // [letter, transliteration, sound, example, meaning]
  letters: [
    ['А', 'a', 'a in father', 'мама', 'mum'],
    ['Б', 'b', 'b in book', 'брат', 'brother'],
    ['В', 'v', 'v in very', 'вода', 'water'],
    ['Г', 'g', 'g in go', 'град', 'city'],
    ['Д', 'd', 'd in dog', 'ден', 'day'],
    ['Ѓ', 'gj', 'a soft g, close to the j in jeans', 'меѓу', 'between'],
    ['Е', 'e', 'e in met', 'езеро', 'lake'],
    ['Ж', 'zh', 's in pleasure', 'жена', 'woman'],
    ['З', 'z', 'z in zoo', 'зима', 'winter'],
    ['Ѕ', 'dz', 'ds in kids', 'ѕвезда', 'star'],
    ['И', 'i', 'ee in see', 'име', 'name'],
    ['Ј', 'j', 'y in yes', 'јајце', 'egg'],
    ['К', 'k', 'k in sky', 'куќа', 'house'],
    ['Л', 'l', 'l in ball', 'леб', 'bread'],
    ['Љ', 'lj', 'lli in million', 'љубов', 'love'],
    ['М', 'm', 'm in map', 'мост', 'bridge'],
    ['Н', 'n', 'n in no', 'нос', 'nose'],
    ['Њ', 'nj', 'ny in canyon', 'коњ', 'horse'],
    ['О', 'o', 'o in more, never reduced', 'око', 'eye'],
    ['П', 'p', 'p in spy', 'пат', 'road'],
    ['Р', 'r', 'a rolled r; it can also be a vowel, as in срце', 'река', 'river'],
    ['С', 's', 's in sun', 'сонце', 'sun'],
    ['Т', 't', 't in stop', 'тато', 'dad'],
    ['Ќ', 'kj', 'a soft k, close to the ch in church', 'ноќ', 'night'],
    ['У', 'u', 'oo in food', 'утро', 'morning'],
    ['Ф', 'f', 'f in fun', 'филм', 'film'],
    ['Х', 'h', 'h in hat, a little rougher', 'хотел', 'hotel'],
    ['Ц', 'c', 'ts in cats', 'цвет', 'flower'],
    ['Ч', 'ch', 'ch in chat', 'чај', 'tea'],
    ['Џ', 'dzh', 'j in jam', 'џеб', 'pocket'],
    ['Ш', 'sh', 'sh in shop', 'шеќер', 'sugar'],
  ],
  lat: {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', ѓ: 'gj', е: 'e', ж: 'zh', з: 'z', ѕ: 'dz', и: 'i', ј: 'j', к: 'k', л: 'l', љ: 'lj', м: 'm',
    н: 'n', њ: 'nj', о: 'o', п: 'p', р: 'r', с: 's', т: 't', ќ: 'kj', у: 'u', ф: 'f', х: 'h', ц: 'c', ч: 'ch', џ: 'dzh', ш: 'sh', ѐ: 'e', ѝ: 'i',
  },
  alphabetIntro: 'Thirty-one letters, one sound each: Macedonian is written the way it is said.',
  letterRules: `
  <h3>Stress the third syllable from the end</h3><p>In words of three or more syllables the stress falls on the third syllable from the end: <b>ма-ке-ДО-ни-ја</b>, <b>ДЕ-вој-ка</b>. Shorter words stress the first syllable: <b>МА-ма</b>. When an ending is added, the stress moves: <b>ПРИ-ја-тел</b>, <b>при-ЈА-те-лот</b>.</p>
  <h3>Ѓ, Ќ, Ѕ and Џ</h3><p><b>Ѓ</b> and <b>Ќ</b> are soft sounds made with the middle of the tongue: <b>ноќ</b>, <b>куќа</b>, <b>меѓу</b>. <b>Ѕ</b> is “dz” as in kids: <b>ѕвезда</b>. <b>Џ</b> is the j of jam: <b>џеб</b>.</p>
  <h3>Љ and Њ are single letters</h3><p>There is no soft sign. Soft l and n have their own letters: <b>љубов</b>, <b>коњ</b>. <b>Р</b> can carry a syllable on its own: <b>срце</b>, <b>прст</b>.</p>
  <h3>Endings lose their voice</h3><p>At the end of a word <b>б, д, г, з, ж, в</b> sound like <b>п, т, к, с, ш, ф</b>: <b>леб</b> sounds like “lep”, <b>град</b> like “grat”. The spelling does not change.</p>
  <h3>Small marks that change the word</h3><p>A grave accent tells short words apart: <b>сѐ</b> (everything) and <b>се</b> (are, oneself), <b>нѐ</b> (us) and <b>не</b> (not), <b>ѝ</b> (to her) and <b>и</b> (and).</p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Правопис на македонскиот литературен јазик, Институт за македонски јазик „Крсте Мисирков“ (Macedonian orthography)',
    'Дигитален речник на македонскиот јазик (Digital dictionary of the Macedonian language)',
  ],
};
(() => {
const C = window.OL_COURSES.mk;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Reading Macedonian</h3>
    <p>Macedonian uses a Cyrillic alphabet of 31 letters, one sound for each letter. Learn it in the Letters tab. The letters <b>ѓ, ќ, ѕ</b> are found only in Macedonian.</p>
    <h3>Hello and goodbye</h3>
    <p><b>Здраво</b> works almost anywhere. <b>Добро утро</b> is for the morning, <b>добар ден</b> for the day and <b>добра вечер</b> for the evening. To leave, say <b>довидување</b>, or <b>чао</b> to a friend.</p>
    <h3>To be: сум</h3>
    <p><b>јас сум, ти си, тој / таа е, ние сме, вие сте, тие се</b>. The pronoun is often left out: <b>Од Скопје сум.</b> = I am from Skopje.</p>
    <h3>Ти and вие</h3>
    <p><b>Ти</b> is for friends, family and children. <b>Вие</b> is for strangers, older people and more than one person: <b>Како сте?</b></p>`, [
    L('Hello', [
      ['здраво', 'hello / hi', 'hello', 'hi'],
      ['добро утро', 'good morning'],
      ['добар ден', 'good afternoon / good day', 'good afternoon', 'good day', 'hello'],
      ['добра вечер', 'good evening'],
      ['довидување', 'goodbye', 'bye'],
      ['благодарам', 'thank you', 'thanks'],
    ], [
      ['Здраво, Ана!', 'Hi, Ana!', 'Hello, Ana!', 'Hey, Ana!'],
      ['Добар ден, господине Петровски.', 'Good afternoon, Mr Petrovski.', 'Good day, Mr Petrovski.', 'Hello, Mr Petrovski.'],
      ['Добро утро, мамо.', 'Good morning, Mum.'],
      ['Како си?', 'How are you?', 'How are you doing?', 'How is it going?', '~Како сте?'],
      ['Добро сум, благодарам.', 'I am fine, thank you.', 'I am well, thank you.', 'I am good, thank you.', 'Fine, thank you.', 'Fine, thanks.', 'I am fine, thanks.', 'Good, thanks.', 'Well, thank you.', '~Добро, фала.', '~Добро сум, фала.'],
      ['Довидување, до утре!', 'Goodbye, see you tomorrow!', 'Bye, see you tomorrow!', 'Goodbye, until tomorrow!', 'Goodbye, till tomorrow!'],
    ]),
    L('Introductions', [
      ['јас', 'I'],
      ['ти', 'you (informal)', 'you'],
      ['вие', 'you (formal / plural)', 'you'],
      ['тој', 'he'],
      ['таа', 'she'],
      ['се викам', 'my name is', 'I am called'],
    ], [
      ['Јас се викам Марко.', 'My name is Marko.', 'I am called Marko.', '~Се викам Марко.'],
      ['Како се викаш?', 'What is your name?', 'What are you called?', '~Како се викате?'],
      ['Таа се вика Елена.', 'Her name is Elena.', 'She is called Elena.'],
      ['Тој е Никола, а јас сум Ана.', 'He is Nikola and I am Ana.', 'He is Nikola, and I am Ana.'],
      ['Мило ми е.', 'Nice to meet you.', 'Pleased to meet you.', 'It is nice to meet you.', '~Драго ми е.'],
      ['Ти си Ана, нели?', 'You are Ana, right?', 'You are Ana, are you not?', 'Are you Ana?', '~Вие сте Ана, нели?'],
    ]),
    L('Where are you from?', [
      ['од', 'from / of', 'from', 'of'],
      ['каде', 'where'],
      ['Македонија', 'Macedonia', 'North Macedonia'],
      ['Англија', 'England'],
      ['град', 'city / town', 'city', 'town'],
      ['исто така', 'also / too', 'also', 'too', 'as well'],
    ], [
      ['Од каде си?', 'Where are you from?', 'Where do you come from?', '~Од каде сте?'],
      ['Јас сум од Македонија.', 'I am from Macedonia.', 'I come from Macedonia.', 'I am from North Macedonia.', '~Од Македонија сум.'],
      ['Таа е од Англија.', 'She is from England.', 'She comes from England.'],
      ['Тој е исто така од Скопје.', 'He is also from Skopje.', 'He is from Skopje too.', 'He is from Skopje as well.', 'He also comes from Skopje.', '=Тој исто така е од Скопје.'],
      ['Ние сме од Охрид.', 'We are from Ohrid.', 'We come from Ohrid.'],
      ['Скопје е голем град.', 'Skopje is a big city.', 'Skopje is a large city.', 'Skopje is a big town.'],
    ]),
  ], { title: 'На забава', lines: [
    ['Ана', 'Здраво! Јас сум Ана. А ти?', 'Hi! I am Ana. And you?'],
    ['Марко', 'Здраво, Ана. Се викам Марко.', 'Hi, Ana. My name is Marko.'],
    ['Ана', 'Од каде си, Марко?', 'Where are you from, Marko?'],
    ['Марко', 'Од Битола сум. А ти?', 'I am from Bitola. And you?'],
    ['Ана', 'Јас сум од Охрид.', 'I am from Ohrid.'],
    ['Марко', 'О, Охрид е многу убав! Мило ми е.', 'Oh, Ohrid is very beautiful! Nice to meet you.'],
  ], q: [['Where is Marko from?', ['Bitola', 'Ohrid', 'Skopje']], ['Where is Ana from?', ['Ohrid', 'Bitola', 'England']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>The ending shows the gender</h3>
    <p>A consonant is usually masculine (<b>брат</b>), <b>-а</b> feminine (<b>сестра</b>), <b>-о, -е</b> neuter (<b>дете</b>). Adjectives follow: <b>висок брат, висока сестра, високо дете</b>, plural <b>високи</b>.</p>
    <h3>“The” goes on the end</h3>
    <p>Macedonian has no word for “the”: it is an ending. <b>брат → братот, сестра → сестрата, дете → детето, деца → децата</b>.</p>
    <h3>My mother: мајка ми</h3>
    <p>For close family a short word after the noun means “my, your, his”: <b>мајка ми</b> (my mother), <b>брат ти</b> (your brother), <b>сестра му</b> (his sister). With other words use <b>мојот, мојата</b>: <b>мојот пријател</b>.</p>
    <h3>Age</h3>
    <p>You “have” years: <b>Имам дваесет години.</b> Ask: <b>Колку години имаш?</b></p>`, [
    L('My family', [
      ['мајка', 'mother'],
      ['татко', 'father'],
      ['брат', 'brother'],
      ['сестра', 'sister'],
      ['родители', 'parents'],
      ['ќерка', 'daughter'],
    ], [
      ['Ова е мајка ми.', 'This is my mother.', 'This is my mum.', '~Ова е мојата мајка.'],
      ['Имам брат и сестра.', 'I have a brother and a sister.'],
      ['Татко ми е лекар.', 'My father is a doctor.', 'My dad is a doctor.'],
      ['Сестра ми живее во Скопје.', 'My sister lives in Skopje.'],
      ['Моите родители се од Струмица.', 'My parents are from Strumica.'],
      ['Тие имаат една ќерка.', 'They have one daughter.', 'They have a daughter.'],
    ]),
    L('Friends and children', [
      ['пријател', 'friend (man)', 'friend'],
      ['пријателка', 'friend (woman)', 'friend', 'girlfriend'],
      ['дете', 'child', 'kid'],
      ['момче', 'boy / boyfriend', 'boy', 'boyfriend', 'young man'],
      ['девојка', 'girl / girlfriend', 'girl', 'girlfriend', 'young woman'],
      ['маж', 'man / husband', 'man', 'husband'],
    ], [
      ['Марко е мој пријател.', 'Marko is my friend.', 'Marko is a friend of mine.'],
      ['Ана е моја пријателка.', 'Ana is my friend.', 'Ana is a friend of mine.'],
      ['Тоа момче е брат ми.', 'That boy is my brother.'],
      ['Таа девојка е од Струга.', 'That girl is from Struga.'],
      ['Немаме деца.', 'We have no children.', 'We do not have children.', 'We do not have any children.', 'We have no kids.'],
      ['Мојот маж е од Англија.', 'My husband is from England.', '~Маж ми е од Англија.'],
    ]),
    L('Age and looks', [
      ['години', 'years', 'years old'],
      ['висок', 'tall'],
      ['низок', 'short (not tall)', 'short'],
      ['млад', 'young'],
      ['стар', 'old'],
      ['убав', 'beautiful / nice', 'beautiful', 'nice', 'handsome', 'pretty', 'lovely'],
    ], [
      ['Колку години имаш?', 'How old are you?', '~Колку години имате?'],
      ['Имам дваесет години.', 'I am twenty.', 'I am twenty years old.'],
      ['Брат ми е многу висок.', 'My brother is very tall.'],
      ['Сестра ми е ниска и млада.', 'My sister is short and young.'],
      ['Баба ми е стара, но многу убава.', 'My grandmother is old, but very beautiful.', 'My grandmother is old but very beautiful.', 'My grandma is old, but very beautiful.', 'My grandma is old but very pretty.', 'My grandmother is old but very pretty.'],
      ['Тој е млад и убав.', 'He is young and handsome.', 'He is young and good-looking.'],
    ]),
  ], { title: 'Фотографијата', lines: [
    ['Елена', 'Кој е ова момче?', 'Who is this boy?'],
    ['Бојан', 'Тоа е брат ми, Никола.', 'That is my brother, Nikola.'],
    ['Елена', 'Многу е висок! Колку години има?', 'He is very tall! How old is he?'],
    ['Бојан', 'Има петнаесет години.', 'He is fifteen.'],
    ['Елена', 'А оваа девојка?', 'And this girl?'],
    ['Бојан', 'Тоа е сестра ми. Таа живее во Англија.', 'That is my sister. She lives in England.'],
  ], q: [['Who is Nikola?', ["Bojan's brother", "Elena's brother", "Bojan's friend"]], ['Where does the sister live?', ['In England', 'In Skopje', 'In Ohrid']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>I drink, I eat</h3>
    <p>Every “I” form ends in <b>-м</b>: <b>пијам</b> (I drink), <b>јадам</b> (I eat), <b>сакам</b> (I want, I like). “You” ends in <b>-ш</b>: <b>пиеш, јадеш, сакаш</b>.</p>
    <h3>Asking</h3>
    <p>Put <b>ли</b> after the verb, or <b>дали</b> at the start: <b>Сакаш ли кафе?</b> = <b>Дали сакаш кафе?</b> = Do you want coffee?</p>
    <h3>Not</h3>
    <p><b>не</b> goes before the verb: <b>Не јадам месо.</b> “I have not” is one word: <b>немам</b>.</p>
    <h3>Please and the bill</h3>
    <p><b>Молам</b> means please, and also “you are welcome”. Ask for the bill with <b>Сметката, молам.</b></p>`, [
    L('Drinks', [
      ['кафе', 'coffee'],
      ['чај', 'tea'],
      ['вода', 'water'],
      ['млеко', 'milk'],
      ['сок', 'juice'],
      ['пиво', 'beer'],
    ], [
      ['Пијам кафе со млеко.', 'I drink coffee with milk.', 'I am drinking coffee with milk.'],
      ['Сакаш ли чај?', 'Do you want tea?', 'Would you like tea?', 'Do you want some tea?', 'Would you like some tea?', 'Do you like tea?', '~Дали сакаш чај?', '~Сакате ли чај?'],
      ['Една вода, молам.', 'A water, please.', 'One water, please.', 'Water, please.', 'A glass of water, please.'],
      ['Тој пие пиво.', 'He drinks beer.', 'He is drinking beer.', 'He is drinking a beer.'],
      ['Сокот е ладен.', 'The juice is cold.'],
      ['Не пијам млеко.', 'I do not drink milk.'],
    ]),
    L('Food', [
      ['леб', 'bread'],
      ['сирење', 'cheese'],
      ['месо', 'meat'],
      ['риба', 'fish'],
      ['супа', 'soup'],
      ['салата', 'salad'],
    ], [
      ['Јадам леб и сирење.', 'I eat bread and cheese.', 'I am eating bread and cheese.'],
      ['Таа не јаде месо.', 'She does not eat meat.'],
      ['Супата е топла.', 'The soup is hot.', 'The soup is warm.'],
      ['Сакам риба и салата.', 'I want fish and salad.', 'I like fish and salad.', 'I would like fish and salad.'],
      ['Една шопска салата, молам.', 'A shopska salad, please.', 'One shopska salad, please.', 'Shopska salad, please.'],
    ]),
    L('At the restaurant', [
      ['ресторан', 'restaurant'],
      ['келнер', 'waiter'],
      ['мени', 'menu'],
      ['сметка', 'bill / account', 'bill', 'check', 'account'],
      ['вкусен', 'tasty / delicious', 'tasty', 'delicious'],
      ['молам', "please / you're welcome", 'please', "you're welcome"],
    ], [
      ['Може менито, молам?', 'Can I have the menu, please?', 'May I have the menu, please?', 'Could I have the menu, please?', 'The menu, please.'],
      ['Келнерот е многу љубезен.', 'The waiter is very kind.', 'The waiter is very polite.', 'The waiter is very nice.'],
      ['Сметката, молам.', 'The bill, please.', 'The check, please.'],
      ['Рибата е многу вкусна.', 'The fish is very tasty.', 'The fish is delicious.', 'The fish is very good.', 'The fish is really tasty.'],
      ['Овој ресторан е добар.', 'This restaurant is good.'],
      ['Што препорачувате?', 'What do you recommend?', 'What would you recommend?'],
    ]),
  ], { title: 'Во кафулето', lines: [
    ['Келнер', 'Добар ден! Што сакате?', 'Good afternoon! What would you like?'],
    ['Ивана', 'Едно кафе со млеко, молам.', 'A coffee with milk, please.'],
    ['Келнер', 'А вие, господине?', 'And you, sir?'],
    ['Петар', 'Јас сакам чај. Имате ли нешто за јадење?', 'I would like tea. Do you have anything to eat?'],
    ['Келнер', 'Имаме бурек со сирење. Многу е вкусен.', 'We have burek with cheese. It is very tasty.'],
    ['Петар', 'Одлично, еден бурек, молам.', 'Excellent, one burek, please.'],
  ], q: [['What does Ivana order?', ['Coffee with milk', 'Tea', 'Burek']], ['What is the burek filled with?', ['Cheese', 'Meat', 'Fish']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>One, two</h3>
    <p><b>Еден</b> changes with the noun: <b>еден брат, една сестра, едно дете</b>. Two is <b>два</b> for men and things that are masculine, <b>две</b> for the rest: <b>два брата, две сестри</b>.</p>
    <h3>Counting masculine things</h3>
    <p>After a number, masculine nouns for things often take <b>-а</b>: <b>два брата, три града</b>. Money and most people use the normal plural: <b>сто денари, пет студенти</b>.</p>
    <h3>Days</h3>
    <p>“On Monday” is <b>во понеделник</b>, “today” <b>денес</b>, “tomorrow” <b>утре</b>. Days are written with a small letter.</p>
    <h3>Prices</h3>
    <p>Money is the <b>денар</b>. Ask <b>Колку чини?</b> (How much is it?) or, for more than one thing, <b>Колку чинат?</b></p>`, [
    L('Numbers', [
      ['еден', 'one'],
      ['два', 'two'],
      ['три', 'three'],
      ['четири', 'four'],
      ['пет', 'five'],
      ['десет', 'ten'],
    ], [
      ['Имам два брата.', 'I have two brothers.'],
      ['Три кафиња, молам.', 'Three coffees, please.'],
      ['Таа има едно дете.', 'She has one child.', 'She has a child.'],
      ['Четири и пет се девет.', 'Four and five are nine.', 'Four plus five is nine.', 'Four and five make nine.', 'Four plus five equals nine.', 'Four and five is nine.'],
      ['Имам десет денари.', 'I have ten denars.'],
    ]),
    L('Days', [
      ['понеделник', 'Monday'],
      ['среда', 'Wednesday'],
      ['петок', 'Friday'],
      ['сабота', 'Saturday'],
      ['недела', 'Sunday / week', 'Sunday', 'week'],
      ['денес', 'today'],
    ], [
      ['Денес е понеделник.', 'Today is Monday.', 'It is Monday today.'],
      ['Во среда работам.', 'I work on Wednesday.', 'On Wednesday I work.', 'I work on Wednesdays.', 'I am working on Wednesday.', '=Работам во среда.'],
      ['Во петок одиме во кино.', 'On Friday we are going to the cinema.', 'We are going to the cinema on Friday.', 'We go to the cinema on Friday.', 'On Friday we go to the cinema.', 'We are going to the movies on Friday.'],
      ['Во сабота и недела не работам.', 'I do not work on Saturday and Sunday.', 'I do not work on Saturdays and Sundays.', 'On Saturday and Sunday I do not work.'],
      ['Неделата има седум дена.', 'A week has seven days.', 'The week has seven days.', 'There are seven days in a week.'],
    ]),
    L('Up to 100', [
      ['дваесет', 'twenty'],
      ['педесет', 'fifty'],
      ['сто', 'a hundred', 'one hundred', 'hundred'],
      ['колку', 'how much / how many', 'how much', 'how many'],
      ['денар', 'denar (money)', 'denar'],
      ['чини', '(it) costs', 'costs'],
    ], [
      ['Колку чини кафето?', 'How much is the coffee?', 'How much does the coffee cost?'],
      ['Кафето чини педесет денари.', 'The coffee costs fifty denars.', 'The coffee is fifty denars.'],
      ['Тоа чини сто денари.', 'That costs a hundred denars.', 'That costs one hundred denars.', 'It costs a hundred denars.', 'It costs one hundred denars.', 'That is a hundred denars.'],
      ['Мајка ми има педесет години.', 'My mother is fifty.', 'My mother is fifty years old.', 'My mum is fifty.'],
      ['Во групата има дваесет студенти.', 'There are twenty students in the group.', 'The group has twenty students.'],
      ['Колку чинат јаболката?', 'How much are the apples?', 'How much do the apples cost?'],
    ]),
  ], { title: 'На пазар', lines: [
    ['Марија', 'Добар ден! Колку чинат доматите?', 'Good afternoon! How much are the tomatoes?'],
    ['Продавач', 'Педесет денари килото.', 'Fifty denars a kilo.'],
    ['Марија', 'А јаболката?', 'And the apples?'],
    ['Продавач', 'Дваесет денари. Многу се убави.', 'Twenty denars. They are very nice.'],
    ['Марија', 'Две кила јаболка, молам.', 'Two kilos of apples, please.'],
    ['Продавач', 'Повелете. Четириесет денари.', 'Here you are. Forty denars.'],
  ], q: [['How much are the tomatoes?', ['Fifty denars a kilo', 'Twenty denars a kilo', 'Forty denars a kilo']], ['What does Marija buy?', ['Two kilos of apples', 'Two kilos of tomatoes', 'One kilo of apples']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>Where is it?</h3>
    <p><b>Каде е банката?</b> = Where is the bank? Answer with <b>во</b> (in) or <b>на</b> (on, at): <b>во паркот, на улицата, на аголот</b>.</p>
    <h3>There is: има</h3>
    <p><b>Има</b> means both “has” and “there is / there are”: <b>Во градот има музеј.</b> “There is not” is <b>нема</b>.</p>
    <h3>Directions</h3>
    <p>Polite commands end in <b>-ете</b> or <b>-ите</b>: <b>одете право</b> (go straight on), <b>свртете лево</b> (turn left). To a friend: <b>оди, сврти</b>.</p>
    <h3>By bus, on foot</h3>
    <p>“By” a vehicle is <b>со</b>: <b>со автобус, со воз</b>. On foot is <b>пешки</b>.</p>`, [
    L('In the city', [
      ['улица', 'street'],
      ['плоштад', 'square (in a town)', 'square'],
      ['продавница', 'shop', 'store'],
      ['банка', 'bank'],
      ['парк', 'park'],
      ['музеј', 'museum'],
    ], [
      ['Каде е банката?', 'Where is the bank?'],
      ['Продавницата е на оваа улица.', 'The shop is on this street.', 'The store is on this street.'],
      ['Музејот е до паркот.', 'The museum is next to the park.', 'The museum is by the park.'],
      ['Плоштадот е голем и убав.', 'The square is big and beautiful.', 'The square is large and beautiful.', 'The square is big and nice.'],
      ['Во градот има многу паркови.', 'There are many parks in the city.', 'The city has many parks.', 'There are a lot of parks in the city.', 'There are many parks in the town.'],
    ]),
    L('Directions', [
      ['лево', 'left / on the left', 'left', 'on the left', 'to the left'],
      ['десно', 'right / on the right', 'right', 'on the right', 'to the right'],
      ['право', 'straight on', 'straight', 'straight ahead'],
      ['блиску', 'near / close', 'near', 'close', 'nearby'],
      ['далеку', 'far / far away', 'far', 'far away'],
      ['агол', 'corner'],
    ], [
      ['Одете право, па свртете десно.', 'Go straight on, then turn right.', 'Go straight ahead, then turn right.', 'Go straight, then turn right.'],
      ['Банката е лево.', 'The bank is on the left.', 'The bank is to the left.'],
      ['Далеку ли е?', 'Is it far?', 'Is it far away?', '~Дали е далеку?'],
      ['Не, многу е блиску.', 'No, it is very close.', 'No, it is very near.', 'No, it is really close.'],
      ['Аптеката е на аголот.', 'The pharmacy is on the corner.', 'The pharmacy is at the corner.', 'The chemist is on the corner.'],
      ['Извинете, каде е музејот?', 'Excuse me, where is the museum?'],
    ]),
    L('Transport', [
      ['автобус', 'bus'],
      ['воз', 'train'],
      ['такси', 'taxi', 'cab'],
      ['станица', 'station / stop', 'station', 'stop'],
      ['пешки', 'on foot'],
      ['автомобил', 'car'],
    ], [
      ['Одам на работа со автобус.', 'I go to work by bus.', 'I take the bus to work.'],
      ['Возот е многу бавен.', 'The train is very slow.'],
      ['Каде е автобуската станица?', 'Where is the bus station?'],
      ['Одиме пешки.', 'We are walking.', 'We go on foot.', 'We walk.', 'We are going on foot.'],
      ['Земи такси!', 'Take a taxi!', 'Get a taxi!'],
      ['Мојот автомобил е стар.', 'My car is old.'],
    ]),
  ], { title: 'Каде е музејот?', lines: [
    ['Турист', 'Извинете, каде е музејот?', 'Excuse me, where is the museum?'],
    ['Жена', 'Одете право до плоштадот.', 'Go straight on to the square.'],
    ['Турист', 'Далеку ли е?', 'Is it far?'],
    ['Жена', 'Не, пет минути пешки. Потоа свртете лево.', 'No, five minutes on foot. Then turn left.'],
    ['Турист', 'А има ли автобус?', 'And is there a bus?'],
    ['Жена', 'Има, но пешки е побрзо.', 'There is, but it is quicker on foot.'],
  ], q: [['How far is the museum?', ['Five minutes on foot', 'Five minutes by bus', 'Very far']], ['Where should the tourist turn left?', ['After the square', 'At the bank', 'At the station']]] }),
);

C.units.push(
  U('Daily life', 'Everyday actions, languages and work', `
    <h3>No infinitive</h3>
    <p>Macedonian verbs have no “to” form. Dictionaries list the он / она form: <b>чита</b> = to read, <b>зборува</b> = to speak. After “want” or “can” use <b>да</b> + a full form: <b>Сакам да читам.</b> = I want to read.</p>
    <h3>Three endings, one pattern</h3>
    <table><tr><td></td><td>чита</td><td>зборува</td><td>прави</td></tr><tr><td>јас</td><td>читам</td><td>зборувам</td><td>правам</td></tr><tr><td>ти</td><td>читаш</td><td>зборуваш</td><td>правиш</td></tr><tr><td>тој, таа</td><td>чита</td><td>зборува</td><td>прави</td></tr><tr><td>ние</td><td>читаме</td><td>зборуваме</td><td>правиме</td></tr><tr><td>вие</td><td>читате</td><td>зборувате</td><td>правите</td></tr><tr><td>тие</td><td>читаат</td><td>зборуваат</td><td>прават</td></tr></table>
    <h3>Languages</h3>
    <p>Languages are adjectives with a small letter: <b>македонски, англиски, германски</b>. <b>Зборувам македонски.</b> = I speak Macedonian.</p>`, [
    L('Activities', [
      ['чита', 'to read', 'read'],
      ['пишува', 'to write', 'write'],
      ['гледа', 'to watch / to look', 'to watch', 'to look', 'watch', 'look'],
      ['слуша', 'to listen', 'listen', 'to hear'],
      ['готви', 'to cook', 'cook'],
      ['прави', 'to do / to make', 'to do', 'to make', 'do', 'make'],
    ], [
      ['Што правиш?', 'What are you doing?', 'What do you do?'],
      ['Читам книга.', 'I am reading a book.', 'I read a book.'],
      ['Таа пишува писмо.', 'She is writing a letter.', 'She writes a letter.'],
      ['Навечер гледаме телевизија.', 'In the evening we watch television.', 'We watch television in the evening.', 'In the evenings we watch TV.', 'We watch TV in the evenings.', 'We watch TV in the evening.', 'In the evening we watch TV.'],
      ['Тој слуша музика.', 'He is listening to music.', 'He listens to music.'],
      ['Татко ми готви вечера.', 'My father is cooking dinner.', 'My dad is cooking dinner.', 'My father is making dinner.', 'My dad is making dinner.', 'My father cooks dinner.', 'My dad cooks dinner.'],
    ]),
    L('Languages', [
      ['зборува', 'to speak', 'speak', 'to talk'],
      ['разбира', 'to understand', 'understand'],
      ['јазик', 'language / tongue', 'language', 'tongue'],
      ['македонски', 'Macedonian'],
      ['англиски', 'English'],
      ['малку', 'a little / a bit', 'a little', 'a bit', 'little'],
    ], [
      ['Зборуваш ли македонски?', 'Do you speak Macedonian?', '~Дали зборуваш македонски?', '~Зборувате ли македонски?'],
      ['Зборувам малку македонски.', 'I speak a little Macedonian.', 'I speak some Macedonian.', 'I speak a bit of Macedonian.'],
      ['Не разбирам.', 'I do not understand.'],
      ['Таа зборува англиски многу добро.', 'She speaks English very well.', '=Таа многу добро зборува англиски.'],
      ['Македонскиот јазик е убав.', 'Macedonian is beautiful.', 'The Macedonian language is beautiful.', 'Macedonian is a beautiful language.'],
      ['Што значи овој збор?', 'What does this word mean?'],
    ]),
    L('Work and study', [
      ['работа', 'work / job', 'work', 'job'],
      ['работи', 'to work', 'work'],
      ['студент', 'student'],
      ['наставник', 'teacher'],
      ['лекар', 'doctor'],
      ['училиште', 'school'],
    ], [
      ['Каде работиш?', 'Where do you work?', '~Каде работите?'],
      ['Работам во канцеларија.', 'I work in an office.'],
      ['Јас сум студент.', 'I am a student.', '~Јас сум студентка.', '~Студент сум.'],
      ['Сестра ми е наставничка во училиште.', 'My sister is a teacher at a school.', 'My sister is a schoolteacher.', 'My sister is a teacher in a school.'],
      ['Мојата работа е интересна.', 'My job is interesting.', 'My work is interesting.'],
      ['Лекарот работи и во сабота.', 'The doctor works on Saturday too.', 'The doctor also works on Saturday.', 'The doctor works on Saturdays too.', 'The doctor also works on Saturdays.'],
    ]),
  ], { title: 'Нова колешка', lines: [
    ['Горан', 'Здраво! Ти си новата колешка?', 'Hi! Are you the new colleague?'],
    ['Сара', 'Да, јас сум Сара. Од Англија сум.', 'Yes, I am Sarah. I am from England.'],
    ['Горан', 'Зборуваш ли македонски?', 'Do you speak Macedonian?'],
    ['Сара', 'Малку. Учам секој ден.', 'A little. I study every day.'],
    ['Горан', 'Многу добро зборуваш! Што правиш после работа?', 'You speak very well! What do you do after work?'],
    ['Сара', 'Читам и слушам македонска музика.', 'I read and listen to Macedonian music.'],
  ], q: [['Where is Sarah from?', ['England', 'Macedonia', 'Germany']], ['What does Sarah do after work?', ['She reads and listens to music', 'She cooks dinner', 'She watches television']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Colours agree</h3>
    <p>Colours are adjectives and agree with the noun: <b>црвен фустан, црвена кошула, црвено вино, црвени чевли</b>.</p>
    <h3>This and that</h3>
    <p><b>овој, оваа, ова, овие</b> = this, these; <b>тој, таа, тоа, тие</b> = that, those: <b>оваа јакна, овие чевли</b>.</p>
    <h3>The object comes twice</h3>
    <p>When the object has “the”, a short pronoun comes before the verb as well: <b>Ја сакам јакната.</b> = I like the jacket (literally “her I like the jacket”). <b>Го купувам фустанот.</b></p>
    <h3>Can I…?</h3>
    <p><b>Можам ли да…?</b> = Can I…? <b>Можам ли да платам со картичка?</b></p>`, [
    L('Colours', [
      ['црвен', 'red'],
      ['син', 'blue (also: son)', 'blue'],
      ['зелен', 'green'],
      ['жолт', 'yellow'],
      ['бел', 'white'],
      ['црн', 'black'],
    ], [
      ['Небото е сино.', 'The sky is blue.'],
      ['Сакам црвено вино.', 'I like red wine.', 'I want red wine.', 'I would like red wine.'],
      ['Таа носи жолт фустан.', 'She is wearing a yellow dress.', 'She wears a yellow dress.'],
      ['Мачката е црна и бела.', 'The cat is black and white.'],
      ['Тревата е зелена.', 'The grass is green.'],
      ['Која боја ја сакаш?', 'What colour do you like?', 'Which colour do you like?'],
    ]),
    L('Clothes', [
      ['кошула', 'shirt'],
      ['фустан', 'dress'],
      ['панталони', 'trousers', 'pants'],
      ['чевли', 'shoes'],
      ['јакна', 'jacket'],
      ['носи', 'to wear / to carry', 'to wear', 'to carry', 'wear', 'carry'],
    ], [
      ['Ова е нова кошула.', 'This is a new shirt.'],
      ['Можам ли да ја пробам јакната?', 'Can I try on the jacket?', 'Can I try the jacket on?', 'May I try on the jacket?', 'May I try the jacket on?'],
      ['Овие чевли се многу убави.', 'These shoes are very nice.', 'These shoes are very beautiful.', 'These shoes are really nice.'],
      ['Тој носи црни панталони.', 'He is wearing black trousers.', 'He wears black trousers.', 'He is wearing black pants.', 'He wears black pants.'],
      ['Каде е мојот фустан?', 'Where is my dress?'],
    ]),
    L('Prices', [
      ['скап', 'expensive'],
      ['евтин', 'cheap'],
      ['пари', 'money'],
      ['картичка', 'card'],
      ['купува', 'to buy', 'buy'],
      ['плаќа', 'to pay', 'pay'],
    ], [
      ['Ова е премногу скапо.', 'This is too expensive.', 'That is too expensive.', 'It is too expensive.'],
      ['Јакната е евтина.', 'The jacket is cheap.'],
      ['Можам ли да платам со картичка?', 'Can I pay by card?', 'May I pay by card?', 'Can I pay with a card?', 'Can I pay with card?'],
      ['Немам пари.', 'I have no money.', 'I do not have money.', 'I do not have any money.'],
      ['Купувам чевли за сестра ми.', 'I am buying shoes for my sister.', 'I buy shoes for my sister.'],
      ['Секогаш плаќам во готово.', 'I always pay cash.', 'I always pay in cash.'],
    ]),
  ], { title: 'Во продавницата', lines: [
    ['Продавачка', 'Повелете, што барате?', 'Hello, what are you looking for?'],
    ['Јована', 'Барам фустан за свадба.', 'I am looking for a dress for a wedding.'],
    ['Продавачка', 'Овој син фустан е многу убав.', 'This blue dress is very nice.'],
    ['Јована', 'Колку чини?', 'How much is it?'],
    ['Продавачка', 'Три илјади денари.', 'Three thousand denars.'],
    ['Јована', 'Малку е скап, но го земам. Можам ли да платам со картичка?', 'It is a bit expensive, but I will take it. Can I pay by card?'],
  ], q: [['What is Jovana looking for?', ['A dress for a wedding', 'Shoes for work', 'A blue shirt']], ['How does she want to pay?', ['By card', 'In cash', 'Later']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>In and on</h3>
    <p><b>во</b> = in: <b>во кујната</b>. <b>на</b> = on, at: <b>на креветот, на работа</b>. A noun after them keeps its normal form; Macedonian has no cases.</p>
    <h3>Myself: се and си</h3>
    <p>Many daily verbs take <b>се</b> (oneself): <b>се облекувам</b> (I get dressed), <b>се туширам</b> (I shower). <b>си</b> means “for myself”: <b>Си ги мијам забите.</b> = I brush my teeth.</p>
    <h3>Telling the time</h3>
    <p><b>Колку е часот?</b> = What time is it? <b>Часот е осум.</b> = It is eight. <b>во осум часот</b> = at eight. <b>осум и пол</b> = half past eight, <b>осум и петнаесет</b> = quarter past eight.</p>`, [
    L('At home', [
      ['куќа', 'house / home', 'house', 'home'],
      ['стан', 'flat', 'apartment'],
      ['соба', 'room'],
      ['кујна', 'kitchen'],
      ['бања', 'bathroom'],
      ['кревет', 'bed'],
    ], [
      ['Живеам во мал стан.', 'I live in a small flat.', 'I live in a small apartment.'],
      ['Куќата има три соби.', 'The house has three rooms.'],
      ['Мама е во кујната.', 'Mum is in the kitchen.'],
      ['Бањата е десно.', 'The bathroom is on the right.', 'The bathroom is to the right.'],
      ['Мачката спие на креветот.', 'The cat is sleeping on the bed.', 'The cat sleeps on the bed.'],
      ['Мојата соба е мала, но светла.', 'My room is small, but bright.', 'My room is small but bright.', 'My room is small but light.'],
    ]),
    L('My day', [
      ['станува', 'to get up / to stand up', 'to get up', 'to stand up', 'get up'],
      ['појадок', 'breakfast'],
      ['ручек', 'lunch'],
      ['вечера', 'dinner / supper', 'dinner', 'supper'],
      ['спие', 'to sleep', 'sleep'],
      ['мие', 'to wash', 'wash'],
    ], [
      ['Станувам во седум часот.', "I get up at seven o'clock.", 'I get up at seven.'],
      ['За појадок јадам леб и јајца.', 'For breakfast I eat bread and eggs.', 'I eat bread and eggs for breakfast.', 'I have bread and eggs for breakfast.', 'For breakfast I have bread and eggs.'],
      ['Ручекот е во два часот.', "Lunch is at two o'clock.", 'Lunch is at two.'],
      ['Си ги мијам забите.', 'I brush my teeth.', 'I am brushing my teeth.', 'I wash my teeth.'],
      ['Децата спијат.', 'The children are sleeping.', 'The children are asleep.', 'The kids are sleeping.', 'The kids are asleep.'],
      ['Што има за вечера?', 'What is for dinner?', 'What is there for dinner?'],
    ]),
    L('Telling the time', [
      ['час', "hour / o'clock / lesson", 'hour', "o'clock", 'lesson'],
      ['минута', 'minute'],
      ['пол', 'half'],
      ['рано', 'early'],
      ['доцна', 'late'],
      ['часовник', 'clock / watch', 'clock', 'watch'],
    ], [
      ['Колку е часот?', 'What time is it?', 'What is the time?'],
      ['Часот е осум и пол.', 'It is half past eight.', 'It is eight thirty.', '~Осум и пол е.'],
      ['Доцна е, одам дома.', 'It is late, I am going home.', 'It is late, I am going home now.'],
      ['Утре станувам рано.', 'Tomorrow I am getting up early.', 'I am getting up early tomorrow.', 'Tomorrow I get up early.', 'I get up early tomorrow.'],
      ['Чекам веќе дваесет минути.', 'I have been waiting for twenty minutes.', 'I have already been waiting for twenty minutes.', 'I have been waiting twenty minutes already.', 'I have been waiting for twenty minutes already.'],
      ['Мојот часовник е нов.', 'My watch is new.', 'My clock is new.'],
    ]),
  ], { title: 'Утро', lines: [
    ['Мама', 'Стефане, стани! Часот е седум.', "Stefan, get up! It is seven o'clock."],
    ['Стефан', 'Уште пет минути, мамо.', 'Five more minutes, Mum.'],
    ['Мама', 'Доцна е! Појадокот е на масата.', 'It is late! Breakfast is on the table.'],
    ['Стефан', 'Што има за појадок?', 'What is there for breakfast?'],
    ['Мама', 'Леб, сирење и чај.', 'Bread, cheese and tea.'],
    ['Стефан', 'Добро, станувам. Каде е мојот часовник?', 'All right, I am getting up. Where is my watch?'],
  ], q: [['What time is it?', ["Seven o'clock", "Eight o'clock", 'Half past seven']], ['What is for breakfast?', ['Bread, cheese and tea', 'Eggs and coffee', 'Soup and bread']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>It is cold</h3>
    <p>Weather uses the neuter form with <b>е</b>: <b>Студено е.</b> (It is cold.) <b>Топло е.</b> <b>Жешко е.</b> Rain and snow have their own verbs: <b>Врне.</b> (It is raining.) <b>Паѓа снег.</b> (It is snowing.)</p>
    <h3>Seasons</h3>
    <p><b>пролет, лето, есен, зима</b>. “In summer” can be <b>во лето</b> or one word: <b>напролет, налето, наесен, назима</b>.</p>
    <h3>I like to…</h3>
    <p><b>Сакам да</b> + verb: <b>Сакам да танцувам.</b> = I like to dance. <b>Ми се допаѓа</b> = I like it (it pleases me).</p>`, [
    L('Weather', [
      ['време', 'weather / time', 'weather', 'time'],
      ['сонце', 'sun'],
      ['дожд', 'rain'],
      ['снег', 'snow'],
      ['ветер', 'wind'],
      ['студено', 'cold (it is cold)', 'cold'],
    ], [
      ['Какво е времето денес?', 'What is the weather like today?', 'How is the weather today?'],
      ['Денес е студено.', 'It is cold today.', 'Today it is cold.', '=Студено е денес.'],
      ['Врне дожд.', 'It is raining.', 'It rains.', '~Врне.'],
      ['Паѓа снег.', 'It is snowing.', 'It snows.', 'Snow is falling.'],
      ['Сонцето грее.', 'The sun is shining.'],
      ['Дува силен ветер.', 'A strong wind is blowing.', 'There is a strong wind.', 'It is very windy.'],
    ]),
    L('Seasons', [
      ['пролет', 'spring'],
      ['лето', 'summer'],
      ['есен', 'autumn', 'fall'],
      ['зима', 'winter'],
      ['топло', 'warm (it is warm)', 'warm'],
      ['жешко', 'hot (it is hot)', 'hot'],
    ], [
      ['Летото е многу жешко.', 'The summer is very hot.', 'Summer is very hot.'],
      ['Зимата е студена.', 'Winter is cold.', 'The winter is cold.'],
      ['Мојата омилена сезона е пролетта.', 'My favourite season is spring.', 'Spring is my favourite season.'],
      ['Наесен често врне.', 'It often rains in autumn.', 'In autumn it often rains.', 'It often rains in the fall.', 'In the fall it often rains.'],
      ['Денес е топло.', 'It is warm today.', 'Today it is warm.'],
    ]),
    L('Hobbies', [
      ['игра', 'to play', 'play'],
      ['фудбал', 'football', 'soccer'],
      ['музика', 'music'],
      ['филм', 'film', 'movie'],
      ['пее', 'to sing', 'sing'],
      ['танцува', 'to dance', 'dance'],
    ], [
      ['Во сабота играме фудбал.', 'On Saturday we play football.', 'We play football on Saturday.', 'We play football on Saturdays.', 'We play soccer on Saturday.', 'We play soccer on Saturdays.', '=Играме фудбал во сабота.'],
      ['Таа пее многу убаво.', 'She sings very beautifully.', 'She sings very well.', 'She sings really well.'],
      ['Сакам да танцувам.', 'I like to dance.', 'I like dancing.', 'I love dancing.', 'I love to dance.', 'I want to dance.'],
      ['Гледаме филм.', 'We are watching a film.', 'We are watching a movie.', 'We watch a film.', 'We watch a movie.'],
      ['Која музика ја слушаш?', 'What music do you listen to?', 'What kind of music do you listen to?', 'Which music do you listen to?'],
      ['Што правиш во слободното време?', 'What do you do in your free time?', 'What do you do in your spare time?'],
    ]),
  ], { title: 'Дождлива сабота', lines: [
    ['Дејан', 'Денес врне цел ден.', 'It has been raining all day today.'],
    ['Марија', 'Да, и студено е. Нема фудбал.', 'Yes, and it is cold. No football.'],
    ['Дејан', 'Што правиме тогаш?', 'So what do we do?'],
    ['Марија', 'Можеме да гледаме филм.', 'We can watch a film.'],
    ['Дејан', 'Добро. А потоа ќе готвам вечера.', 'All right. And afterwards I will cook dinner.'],
    ['Марија', 'Одлично! Сакам кога ти готвиш.', 'Great! I like it when you cook.'],
  ], q: [['What is the weather like?', ['Rainy and cold', 'Sunny and hot', 'Snowy']], ['What will Dejan do after the film?', ['Cook dinner', 'Play football', 'Go to sleep']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The simple past</h3>
    <p>For something you did or saw, use the past forms in <b>-в</b>: <b>бев</b> (I was), <b>отидов</b> (I went), <b>видов</b> (I saw). Ти, тој and таа share one form: <b>беше</b> = you were / he was / she was.</p>
    <table><tr><td>јас бев</td><td>ние бевме</td></tr><tr><td>ти беше</td><td>вие бевте</td></tr><tr><td>тој, таа беше</td><td>тие беа</td></tr></table>
    <h3>The future: ќе</h3>
    <p>Put <b>ќе</b> before the present: <b>Ќе одам.</b> = I will go. “Will not” is <b>нема да</b>: <b>Нема да одам.</b></p>
    <h3>Time words</h3>
    <p><b>вчера</b> yesterday, <b>денес</b> today, <b>утре</b> tomorrow, <b>минатата недела</b> last week, <b>следната година</b> next year.</p>`, [
    L('Yesterday', [
      ['вчера', 'yesterday'],
      ['бев', '(I) was'],
      ['беше', '(you) were / (he, she, it) was', 'was', 'were'],
      ['отидов', '(I) went'],
      ['видов', '(I) saw'],
      ['направив', '(I) did / made', 'did', 'made'],
    ], [
      ['Вчера бев дома.', 'Yesterday I was at home.', 'I was at home yesterday.', 'I was home yesterday.', 'Yesterday I was home.', '=Бев дома вчера.'],
      ['Каде беше вчера?', 'Where were you yesterday?'],
      ['Отидов во Охрид.', 'I went to Ohrid.'],
      ['Видов многу добар филм.', 'I saw a very good film.', 'I saw a very good movie.', 'I saw a really good film.', 'I saw a really good movie.'],
      ['Што направи вчера?', 'What did you do yesterday?'],
      ['Времето беше убаво.', 'The weather was nice.', 'The weather was beautiful.', 'The weather was good.', 'The weather was lovely.'],
    ]),
    L('Plans', [
      ['утре', 'tomorrow'],
      ['ќе', 'will (future)', 'will'],
      ['нема да', 'will not', "won't"],
      ['можеби', 'maybe / perhaps', 'maybe', 'perhaps'],
      ['план', 'plan'],
      ['одмор', 'holiday / rest', 'holiday', 'vacation', 'rest', 'break'],
    ], [
      ['Утре ќе одам на пазар.', 'Tomorrow I will go to the market.', 'I will go to the market tomorrow.', 'I am going to the market tomorrow.', 'Tomorrow I am going to the market.'],
      ['Нема да работам во сабота.', 'I will not work on Saturday.', 'I am not working on Saturday.', 'I will not be working on Saturday.'],
      ['Можеби ќе врне.', 'Maybe it will rain.', 'It might rain.', 'Perhaps it will rain.', 'It may rain.'],
      ['Кој е твојот план?', 'What is your plan?'],
      ['Во август ќе одиме на одмор.', 'In August we will go on holiday.', 'We will go on holiday in August.', 'We are going on holiday in August.', 'In August we are going on holiday.', 'We will go on vacation in August.', 'We are going on vacation in August.'],
    ]),
    L('Travel', [
      ['патува', 'to travel', 'travel'],
      ['море', 'sea / seaside', 'sea', 'seaside'],
      ['планина', 'mountain'],
      ['куфер', 'suitcase'],
      ['езеро', 'lake'],
      ['плажа', 'beach'],
    ], [
      ['Сакам да патувам.', 'I like to travel.', 'I like travelling.', 'I love travelling.', 'I love to travel.', 'I want to travel.'],
      ['Охридското Езеро е многу длабоко.', 'Lake Ohrid is very deep.'],
      ['Летово одиме на море.', 'This summer we are going to the seaside.', 'This summer we are going to the sea.', 'We are going to the seaside this summer.', 'We are going to the sea this summer.', 'This summer we will go to the sea.'],
      ['Куферот е многу тежок.', 'The suitcase is very heavy.'],
      ['Во зима одиме на планина.', 'In winter we go to the mountains.', 'We go to the mountains in winter.', 'In the winter we go to the mountains.', 'We go to the mountains in the winter.'],
      ['Плажата е полна со луѓе.', 'The beach is full of people.'],
    ]),
  ], { title: 'Телефонски разговор', lines: [
    ['Ана', 'Ало, Никола! Каде беше вчера?', 'Hello, Nikola! Where were you yesterday?'],
    ['Никола', 'Бев во Охрид со родителите.', 'I was in Ohrid with my parents.'],
    ['Ана', 'Убаво! Какво беше времето?', 'Nice! What was the weather like?'],
    ['Никола', 'Беше жешко. Пливавме во езерото.', 'It was hot. We swam in the lake.'],
    ['Ана', 'А утре? Имаш ли план?', 'And tomorrow? Do you have a plan?'],
    ['Никола', 'Утре ќе работам, но во недела ќе одиме на планина.', 'Tomorrow I will work, but on Sunday we will go to the mountains.'],
  ], q: [['Where was Nikola yesterday?', ['In Ohrid', 'At work', 'In the mountains']], ['What will Nikola do on Sunday?', ['Go to the mountains', 'Work', 'Swim in the lake']], ['What was the weather like?', ['Hot', 'Rainy', 'Cold']]] }),
);

Object.assign(C.gloss, {
  'ана': 'Ana (name)', 'марко': 'Marko (name)', 'елена': 'Elena (name)', 'никола': 'Nikola (name)', 'петровски': 'Petrovski (surname)',
  'скопје': 'Skopje (capital city)', 'охрид': 'Ohrid (town on a lake)', 'струмица': 'Strumica (town)', 'струга': 'Struga (town)', 'битола': 'Bitola (city)',
  'добар': 'good', 'добра': 'good', 'добро': 'good / well', 'добри': 'good', 'ден': 'day', 'утро': 'morning', 'вечер': 'evening', 'дена': 'days (after a number)',
  'господине': 'sir / Mr (calling someone)', 'господин': 'Mr / gentleman', 'госпоѓа': 'Mrs / lady', 'мамо': 'Mum (calling her)', 'мама': 'mum', 'баба': 'grandmother / grandma',
  'како': 'how / like', 'си': '(you) are / oneself (for oneself)', 'сум': '(I) am', 'е': 'is / (it) is', 'сме': '(we) are', 'сте': '(you) are (plural / polite)', 'се': '(they) are / oneself',
  'до': 'to / until / next to', 'викам': '(I) call', 'викаш': '(you) call (како се викаш = what is your name)', 'вика': '(he, she) calls (се вика = is called)',
  'а': 'and / but / while', 'и': 'and / also, too', 'но': 'but', 'па': 'then / so', 'мило': 'nice / dear (мило ми е = nice to meet you)', 'ми': 'to me / me / my (after family words)',
  'нели': 'right? / isn’t it?', 'исто': 'the same', 'така': 'so / like that', 'ние': 'we', 'голем': 'big / large', 'ова': 'this', 'тоа': 'that / it',
  'имам': '(I) have', 'имаш': '(you) have', 'има': '(he, she) has / there is', 'имаме': '(we) have', 'имаат': '(they) have', 'немам': '(I) do not have', 'немаме': '(we) do not have', 'нема': 'there is not / (he, she) does not have',
  'живее': '(he, she) lives', 'живеам': '(I) live', 'во': 'in / at / into', 'на': 'on / at / to / of', 'со': 'with / by', 'за': 'for / about', 'моите': 'my (plural)',
  'тие': 'they / those', 'една': 'one / a (f.)', 'едно': 'one / a (n.)', 'мој': 'my', 'моја': 'my (f.)', 'мојот': 'my (the)', 'мојата': 'my (the, f.)',
  'деца': 'children', 'децата': 'the children', 'многу': 'very / a lot / many', 'ниска': 'short (f.)', 'млада': 'young (f.)', 'стара': 'old (f.)', 'убава': 'beautiful (f.)', 'убави': 'beautiful / nice (plural)', 'убаво': 'beautiful / nicely',
  'пијам': '(I) drink', 'пие': '(he, she) drinks', 'сакаш': '(you) want / like', 'сакам': '(I) want / like', 'ли': 'question word (yes / no)', 'не': 'not / no',
  'сокот': 'the juice', 'ладен': 'cold', 'јадам': '(I) eat', 'јаде': '(he, she) eats', 'супата': 'the soup', 'топла': 'warm / hot (f.)', 'шопска': 'shopska (salad of tomato, cucumber and cheese)',
  'може': 'may (I have) / (he, she) can', 'менито': 'the menu', 'келнерот': 'the waiter', 'љубезен': 'kind / polite', 'сметката': 'the bill', 'рибата': 'the fish', 'вкусна': 'tasty (f.)',
  'овој': 'this (m.)', 'оваа': 'this (f.)', 'овие': 'these', 'што': 'what / that', 'препорачувате': '(you) recommend (polite)',
  'брата': 'brothers (after a number)', 'кафиња': 'coffees', 'девет': 'nine', 'седум': 'seven', 'осум': 'eight', 'денари': 'denars', 'работам': '(I) work', 'одиме': '(we) go',
  'кино': 'cinema', 'неделата': 'the week / Sunday', 'кафето': 'the coffee', 'групата': 'the group', 'студенти': 'students', 'чинат': '(they) cost', 'јаболката': 'the apples',
  'банката': 'the bank', 'продавницата': 'the shop', 'музејот': 'the museum', 'паркот': 'the park', 'плоштадот': 'the square', 'градот': 'the city / the town', 'паркови': 'parks',
  'одете': 'go! (polite)', 'свртете': 'turn! (polite)', 'аптеката': 'the pharmacy', 'аголот': 'the corner', 'извинете': 'excuse me / sorry (polite)', 'одам': '(I) go / walk',
  'возот': 'the train', 'бавен': 'slow', 'автобуската': 'bus (adj., the)', 'земи': 'take!', 'правиш': '(you) do / make', 'читам': '(I) read', 'книга': 'book', 'писмо': 'letter',
  'навечер': 'in the evening', 'гледаме': '(we) watch', 'телевизија': 'television', 'зборуваш': '(you) speak', 'зборувам': '(I) speak', 'разбирам': '(I) understand',
  'македонскиот': 'the Macedonian', 'значи': '(it) means', 'збор': 'word', 'работиш': '(you) work', 'канцеларија': 'office', 'наставничка': 'teacher (woman)',
  'интересна': 'interesting (f.)', 'лекарот': 'the doctor', 'небото': 'the sky', 'сино': 'blue (n.)', 'црвено': 'red (n.)', 'вино': 'wine', 'мачката': 'the cat',
  'црна': 'black (f.)', 'бела': 'white (f.)', 'тревата': 'the grass', 'зелена': 'green (f.)', 'која': 'which / what (f.)', 'боја': 'colour', 'ја': 'her / it (object)',
  'нова': 'new (f.)', 'нов': 'new', 'можам': '(I) can', 'да': 'yes / to (before a verb)', 'пробам': '(I) try (on)', 'јакната': 'the jacket', 'црни': 'black (plural)',
  'премногу': 'too / too much', 'скапо': 'expensive (n.)', 'евтина': 'cheap (f.)', 'платам': '(I) pay (once)', 'купувам': '(I) buy', 'секогаш': 'always', 'плаќам': '(I) pay',
  'готово': 'cash (во готово = in cash) / ready', 'мал': 'small', 'мала': 'small (f.)', 'куќата': 'the house', 'соби': 'rooms', 'кујната': 'the kitchen', 'бањата': 'the bathroom',
  'креветот': 'the bed', 'светла': 'bright / light (f.)', 'станувам': '(I) get up', 'часот': "the hour / o'clock (колку е часот = what time is it)", 'јајца': 'eggs',
  'ручекот': 'the lunch', 'ги': 'them (object)', 'мијам': '(I) wash', 'забите': 'the teeth', 'спијат': '(they) sleep', 'дома': 'at home / home', 'чекам': '(I) wait',
  'веќе': 'already / any more', 'минути': 'minutes', 'какво': 'what kind of / how', 'времето': 'the weather / the time', 'врне': '(it) rains', 'паѓа': '(it) falls',
  'сонцето': 'the sun', 'грее': '(it) shines', 'дува': '(it) blows', 'силен': 'strong', 'летото': 'the summer', 'зимата': 'the winter', 'студена': 'cold (f.)',
  'омилена': 'favourite (f.)', 'сезона': 'season', 'пролетта': 'the spring', 'наесен': 'in autumn', 'често': 'often', 'играме': '(we) play', 'танцувам': '(I) dance',
  'слушаш': '(you) listen', 'слободното': 'free (the)', 'направи': '(you) did / (he, she) did', 'пазар': 'market', 'кој': 'who / which', 'твојот': 'your (the)',
  'август': 'August', 'патувам': '(I) travel', 'охридското': 'Ohrid (adj., the)', 'длабоко': 'deep (n.)', 'летово': 'this summer', 'куферот': 'the suitcase',
  'тежок': 'heavy', 'плажата': 'the beach', 'полна': 'full (f.)', 'луѓе': 'people', 'фала': 'thanks', 'драго': 'glad (драго ми е = pleased to meet you)',
  'викате': '(you) call (polite)', 'дали': 'question word (whether)', 'сакате': '(you) want / like (polite)', 'зборувате': '(you) speak (polite)',
  'работите': '(you) work (polite)', 'студентка': 'student (woman)', 'имате': '(you) have (polite)', 'колата': 'the car', 'маж': 'man / husband',
});
})();
