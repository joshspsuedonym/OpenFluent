// OpenFluent: Bulgarian course (CEFR A1 to C2). This file holds units 1–10 (A1).
// Word:     [target, english, ...accepted alternatives]
// Sentence: [target, english, ...accepted English alternatives, '=alternative Bulgarian word order']
// Story:    { title, lines: [[speaker, Bulgarian, English]], q: [[question, [right answer, wrong, wrong]]] }
window.OL_COURSES = window.OL_COURSES || {};
window.OL_COURSES.bg = {
  id: 'bg',
  name: 'Bulgarian',
  native: 'Български',
  color: '#166534',
  tts: ['bg-BG', 'bg'],
  script: 'cyr',
  keys: ['а', 'б', 'в', 'г', 'д', 'е', 'ж', 'з', 'и', 'й', 'к', 'л', 'м', 'н', 'о', 'п', 'р', 'с', 'т', 'у', 'ф', 'х', 'ц', 'ч', 'ш', 'щ', 'ъ', 'ь', 'ю', 'я'],
  units: [],
  gloss: {},
  // [letter, transliteration, sound, example, meaning]
  letters: [
    ['А', 'a', 'a in father', 'мама', 'mum'],
    ['Б', 'b', 'b in book', 'баба', 'grandmother'],
    ['В', 'v', 'v in very', 'вода', 'water'],
    ['Г', 'g', 'g in go, always hard', 'град', 'city'],
    ['Д', 'd', 'd in dog', 'дом', 'home'],
    ['Е', 'e', 'e in met', 'есен', 'autumn'],
    ['Ж', 'zh', 's in pleasure', 'жена', 'woman'],
    ['З', 'z', 'z in zoo', 'зима', 'winter'],
    ['И', 'i', 'ee in see', 'име', 'name'],
    ['Й', 'y', 'y in boy', 'чай', 'tea'],
    ['К', 'k', 'k in sky', 'котка', 'cat'],
    ['Л', 'l', 'l in lamp', 'лято', 'summer'],
    ['М', 'm', 'm in map', 'море', 'sea'],
    ['Н', 'n', 'n in no', 'нощ', 'night'],
    ['О', 'o', 'o in more', 'око', 'eye'],
    ['П', 'p', 'p in spy', 'път', 'road'],
    ['Р', 'r', 'a short rolled r', 'риба', 'fish'],
    ['С', 's', 's in sun', 'сол', 'salt'],
    ['Т', 't', 't in stop', 'торта', 'cake'],
    ['У', 'u', 'oo in food', 'ухо', 'ear'],
    ['Ф', 'f', 'f in fun', 'фурна', 'oven / bakery'],
    ['Х', 'h', 'ch in Scottish loch, but softer', 'хляб', 'bread'],
    ['Ц', 'ts', 'ts in cats', 'цвете', 'flower'],
    ['Ч', 'ch', 'ch in chat', 'час', 'hour'],
    ['Ш', 'sh', 'sh in shop', 'шапка', 'hat'],
    ['Щ', 'sht', 'sht, as in “pushed it” said fast', 'щастие', 'happiness'],
    ['Ъ', 'a', 'a in about, a short dull vowel', 'къща', 'house'],
    ['Ь', 'y', 'only before о: a y sound, as in yoghurt', 'шофьор', 'driver'],
    ['Ю', 'yu', 'u in use', 'юли', 'July'],
    ['Я', 'ya', 'ya in yard', 'ябълка', 'apple'],
  ],
  lat: {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', ѝ: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n',
    о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sht', ъ: 'a', ь: 'y',
    ю: 'yu', я: 'ya',
  },
  alphabetIntro: 'Thirty letters, read almost exactly as they are written.',
  letterRules: `
  <h3>Ъ is a vowel</h3><p><b>Ъ</b> is a short, dull vowel like the a in “about”: <b>път</b> (road), <b>сън</b> (dream). Bulgarian romanization writes it as a.</p>
  <h3>Щ is “sht”</h3><p><b>Щ</b> is two sounds, sh plus t: <b>нощ</b> is “nosht”, <b>ще</b> is “shte”.</p>
  <h3>Unstressed vowels are weaker</h3><p>Stress is not marked and can fall on any syllable. Without stress, <b>а</b> sounds close to <b>ъ</b> and <b>о</b> close to <b>у</b>: <b>вода</b> sounds almost like “vuda”.</p>
  <h3>Endings lose their voice</h3><p>At the end of a word, <b>б, в, г, д, ж, з</b> sound like <b>п, ф, к, т, ш, с</b>: <b>хляб</b> ends in p, <b>град</b> in t.</p>`,
  sources: [
    'Council of Europe: CEFR descriptors (A1–C2 topics)',
    'Институт за български език, БАН: Официален правописен речник на българския език (spelling)',
    'Закон за транслитерацията, 2009 (official Bulgarian romanization)',
  ],
};
(() => {
const C = window.OL_COURSES.bg;
const U = (title, desc, tips, lessons, story) => ({ title, desc, tips, lessons, story });
const L = (title, words, sents) => ({ title, words, sents });

C.units.push(
  U('Greetings', 'Say hello, introduce yourself, say where you are from', `
    <h3>Reading Bulgarian</h3>
    <p>Bulgarian uses the Cyrillic alphabet, thirty letters in all. Learn them in the Letters tab. Most letters have one sound. Watch out for <b>ъ</b>, a short vowel like the a in “about”, and <b>щ</b>, which says “sht”.</p>
    <h3>Hello and goodbye</h3>
    <p><b>Здравей</b> is “hi” to one friend; <b>здравейте</b> is for several people or for someone you call <b>вие</b>. <b>Добър ден</b> works with anyone. To leave, say <b>довиждане</b>, or <b>чао</b> to friends.</p>
    <h3>To be: съм</h3>
    <table><tr><td>аз съм</td><td>I am</td></tr><tr><td>ти си</td><td>you are</td></tr><tr><td>той, тя е</td><td>he, she is</td></tr><tr><td>ние сме</td><td>we are</td></tr><tr><td>вие сте</td><td>you are</td></tr><tr><td>те са</td><td>they are</td></tr></table>
    <p>The pronoun is often left out: <b>От София съм.</b> = I am from Sofia.</p>
    <h3>A nod for no</h3>
    <p>Many Bulgarians shake the head for <b>да</b> (yes) and nod for <b>не</b> (no). Trust the words, not the head.</p>`, [
    L('Hello', [
      ['здравей', 'hi / hello (informal)', 'hi', 'hello'],
      ['добро утро', 'good morning'],
      ['добър ден', 'good afternoon / good day', 'good afternoon', 'good day', 'hello'],
      ['добър вечер', 'good evening'],
      ['лека нощ', 'good night', 'goodnight'],
      ['довиждане', 'goodbye', 'bye'],
      ['благодаря', 'thank you', 'thanks'],
    ], [
      ['Здравей, Иване!', 'Hi, Ivan!', 'Hello, Ivan!', 'Hey, Ivan!'],
      ['Добро утро, мамо.', 'Good morning, Mum.', 'Good morning, Mom.', 'Morning, Mum.'],
      ['Добър ден, господин Петров.', 'Good afternoon, Mr Petrov.', 'Good day, Mr Petrov.', 'Hello, Mr Petrov.'],
      ['Добър вечер, госпожо.', 'Good evening, madam.', "Good evening, ma'am."],
      ['Как си?', 'How are you?', 'How are you doing?', 'How are things?', '~Как сте?'],
      ['Добре, благодаря.', 'Fine, thank you.', 'Fine, thanks.', 'I am fine, thank you.', 'I am fine, thanks.', 'Good, thanks.', 'Good, thank you.', 'Well, thank you.', 'I am well, thank you.', 'I am good, thanks.', '=Благодаря, добре.'],
    ]),
    L('Introductions', [
      ['казвам се', 'my name is / I am called', 'my name is', 'I am called'],
      ['аз', 'I'],
      ['ти', 'you (informal)', 'you'],
      ['вие', 'you (formal / several people)', 'you'],
      ['той', 'he'],
      ['тя', 'she'],
    ], [
      ['Казвам се Мария.', 'My name is Maria.', 'I am called Maria.', 'I am Maria.', '~Аз се казвам Мария.'],
      ['Как се казваш?', 'What is your name?', 'What are you called?', '~Как се казвате?'],
      ['Аз съм Иван.', 'I am Ivan.', 'My name is Ivan.', "I'm Ivan."],
      ['Ти ли си Петър?', 'Are you Petar?', 'Is that you, Petar?', '~Вие ли сте Петър?'],
      ['Тя е Елена, а той е Георги.', 'She is Elena and he is Georgi.', 'She is Elena, and he is Georgi.', 'She is Elena, while he is Georgi.'],
      ['Приятно ми е.', 'Nice to meet you.', 'Pleased to meet you.', 'It is nice to meet you.', 'Nice to meet you too.', '~Много ми е приятно.'],
    ]),
    L('Where are you from?', [
      ['от', 'from / of / since', 'from', 'of', 'since'],
      ['България', 'Bulgaria'],
      ['Англия', 'England'],
      ['държава', 'country / state', 'country', 'state'],
      ['град', 'city / town', 'city', 'town'],
      ['откъде', 'where from', 'from where'],
    ], [
      ['Откъде си?', 'Where are you from?', 'Where do you come from?', '~Откъде сте?'],
      ['Аз съм от България.', 'I am from Bulgaria.', 'I come from Bulgaria.', '~От България съм.'],
      ['Тя е от Англия.', 'She is from England.', 'She comes from England.'],
      ['Той също е от София.', 'He is also from Sofia.', 'He is from Sofia too.', 'He is from Sofia as well.', 'He also comes from Sofia.'],
      ['Пловдив е красив град.', 'Plovdiv is a beautiful city.', 'Plovdiv is a beautiful town.', 'Plovdiv is a pretty city.', 'Plovdiv is a lovely city.', 'Plovdiv is a pretty town.'],
      ['България е малка държава.', 'Bulgaria is a small country.'],
    ]),
  ], { title: 'На купона', lines: [
    ['Мария', 'Здравей! Аз съм Мария. А ти?', 'Hi! I am Maria. And you?'],
    ['Иван', 'Здравей, Мария. Казвам се Иван.', 'Hi, Maria. My name is Ivan.'],
    ['Мария', 'Откъде си, Иване?', 'Where are you from, Ivan?'],
    ['Иван', 'От Варна съм. А ти?', 'I am from Varna. And you?'],
    ['Мария', 'Аз съм от Пловдив.', 'I am from Plovdiv.'],
    ['Иван', 'О, Пловдив е много красив град! Приятно ми е.', 'Oh, Plovdiv is a very beautiful city! Nice to meet you.'],
  ], q: [['Where is Ivan from?', ['Varna', 'Plovdiv', 'Sofia']], ['Where is Maria from?', ['Plovdiv', 'Varna', 'London']]] }),

  U('Family', 'Family, friends, age and describing people', `
    <h3>Three genders</h3>
    <p>The ending usually shows the gender: a consonant is masculine (<b>брат</b>), <b>-а, -я</b> feminine (<b>сестра</b>), <b>-о, -е</b> neuter (<b>дете</b>). Adjectives follow: <b>висок</b> брат, <b>висока</b> сестра, <b>високо</b> дете, <b>високи</b> деца.</p>
    <h3>“The” goes on the end</h3>
    <p>Bulgarian has no separate word for “the”. It is added to the end of the word: <b>брат → братът</b>, <b>сестра → сестрата</b>, <b>дете → детето</b>, <b>деца → децата</b>.</p>
    <h3>My, your: short forms</h3>
    <p>For family, put a short word after the noun: <b>майка ми</b> = my mother, <b>брат ти</b> = your brother, <b>баща му</b> = his father, <b>сестра ѝ</b> = her sister. Note <b>ѝ</b> (her) with a mark, and <b>и</b> (and) without.</p>
    <h3>Age and having</h3>
    <p><b>Имам</b> = I have, <b>нямам</b> = I do not have. Age uses <b>на</b>: <b>На двайсет години съм.</b> = I am twenty. Ask: <b>На колко години си?</b></p>`, [
    L('My family', [
      ['майка', 'mother'],
      ['баща', 'father'],
      ['брат', 'brother'],
      ['сестра', 'sister'],
      ['син', 'son'],
      ['дъщеря', 'daughter'],
    ], [
      ['Това е майка ми.', 'This is my mother.', 'This is my mum.', 'This is my mom.', 'That is my mother.'],
      ['Имам брат и сестра.', 'I have a brother and a sister.', 'I have got a brother and a sister.', 'I have one brother and one sister.'],
      ['Баща ми е лекар.', 'My father is a doctor.', 'My dad is a doctor.'],
      ['Синът ми е на десет години.', 'My son is ten years old.', 'My son is ten.'],
      ['Имаш ли дъщеря?', 'Do you have a daughter?', 'Have you got a daughter?', '~Имате ли дъщеря?'],
      ['Сестра ми живее в Бургас.', 'My sister lives in Burgas.'],
    ]),
    L('Friends', [
      ['приятел', 'friend (man) / boyfriend', 'friend', 'boyfriend'],
      ['приятелка', 'friend (woman) / girlfriend', 'friend', 'girlfriend'],
      ['дете', 'child', 'kid'],
      ['деца', 'children', 'kids'],
      ['мъж', 'man / husband', 'man', 'husband'],
      ['жена', 'woman / wife', 'woman', 'wife'],
    ], [
      ['Той е мой приятел.', 'He is my friend.', 'He is a friend of mine.'],
      ['Приятелката ми се казва Ани.', 'My girlfriend is called Ani.', 'My friend is called Ani.', "My girlfriend's name is Ani.", "My friend's name is Ani."],
      ['Те имат три деца.', 'They have three children.', 'They have three kids.', 'They have got three children.'],
      ['Мъжът ѝ е от Гърция.', 'Her husband is from Greece.', 'Her husband comes from Greece.'],
      ['Жена ми работи в банка.', 'My wife works in a bank.', 'My wife works at a bank.'],
      ['Детето спи.', 'The child is sleeping.', 'The child sleeps.', 'The child is asleep.', 'The baby is sleeping.'],
    ]),
    L('Describing people', [
      ['висок', 'tall / high', 'tall', 'high'],
      ['нисък', 'short (person) / low', 'short', 'low'],
      ['млад', 'young'],
      ['стар', 'old'],
      ['хубав', 'nice / pretty / good-looking', 'nice', 'pretty', 'good-looking', 'handsome', 'beautiful'],
      ['коса', 'hair'],
    ], [
      ['Брат ми е висок.', 'My brother is tall.'],
      ['Баба ми е стара, но е много весела.', 'My grandmother is old, but she is very cheerful.', 'My grandmother is old but very cheerful.', 'My grandma is old, but she is very cheerful.', 'My grandma is old but very cheerful.'],
      ['Тя има дълга черна коса.', 'She has long black hair.', 'She has got long black hair.'],
      ['На колко години си?', 'How old are you?', '~На колко години сте?'],
      ['На двайсет и пет години съм.', 'I am twenty-five years old.', 'I am twenty-five.', '~Аз съм на двайсет и пет години.'],
      ['Новият ни съсед е млад и хубав.', 'Our new neighbour is young and handsome.', 'Our new neighbour is young and good-looking.', 'Our new neighbor is young and handsome.', 'Our new neighbour is young and nice.'],
      ['Дядо ми е нисък.', 'My grandfather is short.', 'My grandpa is short.'],
    ]),
  ], { title: 'Снимката', lines: [
    ['Ани', 'Кой е този мъж на снимката?', 'Who is this man in the photo?'],
    ['Петър', 'Това е баща ми.', 'That is my father.'],
    ['Ани', 'Висок е! А тази жена?', 'He is tall! And this woman?'],
    ['Петър', 'Това е сестра ми Елена. Тя живее в Лондон.', 'That is my sister Elena. She lives in London.'],
    ['Ани', 'Има ли деца?', 'Does she have children?'],
    ['Петър', 'Да, има две момчета.', 'Yes, she has two boys.'],
  ], q: [['Who is the tall man?', ["Petar's father", "Petar's brother", "Ani's father"]], ['Where does Elena live?', ['In London', 'In Sofia', 'In Varna']], ['How many children does Elena have?', ['Two', 'One', 'Three']]] }),

  U('Food and drink', 'Order at a café and a restaurant', `
    <h3>One coffee: един, една, едно</h3>
    <p>“One” and “a” follow the gender: <b>един чай</b>, <b>една вода</b>, <b>едно кафе</b>. To order, name the thing and add <b>моля</b>: <b>Едно кафе, моля.</b></p>
    <h3>Questions with ли</h3>
    <p>A yes-or-no question puts <b>ли</b> after the word you ask about: <b>Искаш ли вода?</b> = Do you want water? <b>Вода ли искаш?</b> = Is it water you want?</p>
    <h3>Polite requests</h3>
    <p><b>Може ли менюто?</b> = Can I have the menu? <b>Сметката, моля.</b> = The bill, please. The waiter says <b>Заповядайте</b> = Here you are.</p>`, [
    L('At the café', [
      ['кафе', 'coffee'],
      ['чай', 'tea'],
      ['вода', 'water'],
      ['мляко', 'milk'],
      ['захар', 'sugar'],
      ['сок', 'juice'],
      ['моля', "please / you're welcome", 'please', "you're welcome"],
    ], [
      ['Едно кафе, моля.', 'One coffee, please.', 'A coffee, please.'],
      ['Пиеш ли чай?', 'Do you drink tea?', 'Are you drinking tea?', '~Пиете ли чай?'],
      ['Пия кафе с мляко, без захар.', 'I drink coffee with milk and no sugar.', 'I drink coffee with milk, without sugar.', 'I drink coffee with milk but no sugar.', 'I have coffee with milk and no sugar.'],
      ['Искате ли вода?', 'Would you like some water?', 'Would you like water?', 'Do you want water?', 'Do you want some water?', '~Искаш ли вода?'],
      ['Чаша портокалов сок, моля.', 'A glass of orange juice, please.', 'One glass of orange juice, please.'],
      ['Кафето е горещо.', 'The coffee is hot.'],
    ]),
    L('At the restaurant', [
      ['хляб', 'bread'],
      ['сирене', 'white cheese / cheese', 'cheese', 'white cheese', 'feta'],
      ['месо', 'meat'],
      ['риба', 'fish'],
      ['салата', 'salad'],
      ['супа', 'soup'],
    ], [
      ['Една шопска салата и хляб, моля.', 'A shopska salad and bread, please.', 'One shopska salad and some bread, please.', 'A shopska salad and some bread, please.'],
      ['Не ям месо.', 'I do not eat meat.'],
      ['Рибата е много вкусна.', 'The fish is very tasty.', 'The fish is delicious.', 'The fish is very good.'],
      ['Супата е студена.', 'The soup is cold.'],
      ['Обичам бяло сирене.', 'I love white cheese.', 'I like white cheese.', 'I love feta.', 'I like feta cheese.'],
      ['Какво ще пиете?', 'What will you drink?', 'What would you like to drink?', 'What are you going to drink?', 'What will you have to drink?', '~Какво ще пиеш?'],
    ]),
    L('Ordering', [
      ['искам', 'to want', 'I want', 'want'],
      ['сметка', 'bill / account', 'bill', 'check', 'account'],
      ['меню', 'menu'],
      ['вкусен', 'tasty / delicious', 'tasty', 'delicious'],
      ['гладен', 'hungry'],
      ['десерт', 'dessert'],
    ], [
      ['Гладен съм.', 'I am hungry.', '~Гладна съм.'],
      ['Може ли менюто, моля?', 'Can I have the menu, please?', 'May I have the menu, please?', 'Could I have the menu, please?', 'Could we have the menu, please?', 'Can we have the menu, please?'],
      ['Искам супа и риба.', 'I want soup and fish.', 'I would like soup and fish.', 'I want the soup and the fish.'],
      ['Сметката, моля.', 'The bill, please.', 'The check, please.', 'Could we have the bill, please?', 'Can we have the bill, please?'],
      ['Какво има за десерт?', 'What is there for dessert?', 'What is for dessert?', 'What do you have for dessert?'],
      ['Всичко беше много вкусно.', 'Everything was very tasty.', 'Everything was delicious.', 'Everything was very good.', 'It was all very tasty.', 'It was all delicious.'],
    ]),
  ], { title: 'В кафенето', lines: [
    ['Сервитьорка', 'Добър ден! Какво ще желаете?', 'Good afternoon! What would you like?'],
    ['Стефан', 'Едно кафе и вода, моля.', 'A coffee and water, please.'],
    ['Сервитьорка', 'С мляко ли е кафето?', 'Is the coffee with milk?'],
    ['Стефан', 'Не, без мляко, но със захар.', 'No, without milk, but with sugar.'],
    ['Сервитьорка', 'Нещо за ядене? Баницата е топла.', 'Something to eat? The banitsa is warm.'],
    ['Стефан', 'Да, една баница, моля. Гладен съм!', 'Yes, one banitsa, please. I am hungry!'],
  ], q: [['What does Stefan drink?', ['Coffee and water', 'Tea and juice', 'Only milk']], ['How does he take his coffee?', ['With sugar, no milk', 'With milk, no sugar', 'With milk and sugar']], ['What does he eat?', ['Banitsa', 'Soup', 'Fish']]] }),

  U('Numbers and time', 'Count, tell the day, prices up to 100', `
    <h3>One and two change</h3>
    <p><b>Един</b> брат, <b>една</b> сестра, <b>едно</b> дете. “Two” is <b>два</b> before a masculine thing (<b>два града</b>) and <b>две</b> before the rest (<b>две деца, две евро</b>). For men, Bulgarians say <b>двама, трима</b>: <b>двама братя</b>.</p>
    <h3>Counting people</h3>
    <p>After a number, “people” is <b>души</b>: <b>десет души</b> = ten people.</p>
    <h3>Days and prices</h3>
    <p>“On Monday” is <b>в понеделник</b>, “on Wednesday” <b>в сряда</b>. Bulgaria has paid in euros since 2026: <b>евро</b> does not change (<b>едно евро, пет евро</b>), and a cent is <b>цент</b> or <b>евроцент</b>. Older texts give prices in <b>лева</b>. Ask <b>Колко струва?</b> = How much is it?</p>`, [
    L('Numbers', [
      ['три', 'three'],
      ['четири', 'four'],
      ['пет', 'five'],
      ['десет', 'ten'],
      ['двайсет', 'twenty'],
      ['сто', 'hundred', 'a hundred', 'one hundred'],
    ], [
      ['Имаме три котки.', 'We have three cats.', 'We have got three cats.'],
      ['Тя е на двайсет години.', 'She is twenty years old.', 'She is twenty.'],
      ['В групата има десет души.', 'There are ten people in the group.', 'The group has ten people.'],
      ['Пет и пет е десет.', 'Five and five is ten.', 'Five plus five is ten.', 'Five and five makes ten.', 'Five plus five equals ten.'],
      ['Сто евро е много.', 'A hundred euros is a lot.', 'One hundred euros is a lot.', 'A hundred euros is a lot of money.'],
      ['Четири души чакат отвън.', 'Four people are waiting outside.'],
    ]),
    L('Days of the week', [
      ['понеделник', 'Monday'],
      ['сряда', 'Wednesday'],
      ['петък', 'Friday'],
      ['събота', 'Saturday'],
      ['неделя', 'Sunday'],
      ['седмица', 'week'],
    ], [
      ['Днес е понеделник.', 'Today is Monday.', 'It is Monday today.'],
      ['В събота не работя.', 'I do not work on Saturday.', 'I do not work on Saturdays.', '=Не работя в събота.'],
      ['Ще се видим в петък.', 'See you on Friday.', 'We will see each other on Friday.', 'We will meet on Friday.'],
      ['В неделя сме вкъщи.', 'On Sunday we are at home.', 'We are at home on Sunday.', 'We are at home on Sundays.', 'We are home on Sunday.', '=Вкъщи сме в неделя.'],
      ['Седмицата има седем дни.', 'A week has seven days.', 'The week has seven days.', 'There are seven days in a week.'],
      ['Курсът е в сряда.', 'The course is on Wednesday.', 'The class is on Wednesday.'],
    ]),
    L('Prices', [
      ['колко', 'how much / how many', 'how much', 'how many'],
      ['струва', '(it) costs', 'costs', 'it costs'],
      ['евро', 'euro', 'euros'],
      ['цент', 'cent'],
      ['евтин', 'cheap'],
      ['скъп', 'expensive / dear', 'expensive', 'dear'],
    ], [
      ['Колко струва това?', 'How much is this?', 'How much does this cost?', 'How much does it cost?', 'How much is it?', 'How much is that?'],
      ['Хлябът струва едно евро.', 'The bread costs one euro.', 'The bread is one euro.', 'The bread costs a euro.'],
      ['Кафето струва две евро и петдесет цента.', 'The coffee costs two euros fifty cents.', 'The coffee costs two euros and fifty cents.', 'The coffee is two euros fifty.', 'The coffee costs two fifty.'],
      ['Това е много скъпо.', 'This is very expensive.', 'That is very expensive.', 'It is very expensive.'],
      ['Ябълките са евтини.', 'The apples are cheap.'],
      ['Колко струват доматите?', 'How much are the tomatoes?', 'How much do the tomatoes cost?'],
    ]),
  ], { title: 'На пазара', lines: [
    ['Елена', 'Колко струват доматите?', 'How much are the tomatoes?'],
    ['Продавач', 'Три евро за килограм.', 'Three euros a kilo.'],
    ['Елена', 'Скъпо е! А краставиците?', 'That is expensive! And the cucumbers?'],
    ['Продавач', 'Те са евтини, едно евро.', 'They are cheap, one euro.'],
    ['Елена', 'Добре, два килограма краставици, моля.', 'All right, two kilos of cucumbers, please.'],
    ['Продавач', 'Заповядайте. Две евро.', 'Here you are. Two euros.'],
  ], q: [['How much are the tomatoes?', ['Three euros a kilo', 'One euro a kilo', 'Two euros a kilo']], ['What does Elena buy?', ['Cucumbers', 'Tomatoes', 'Apples']], ['How much does she pay?', ['Two euros', 'Three euros', 'Six euros']]] }),

  U('Around town', 'Places, directions and transport', `
    <h3>Where is it?</h3>
    <p><b>Къде е гарата?</b> = Where is the station? The answer often uses <b>на</b> (on, at): <b>на ъгъла</b>, <b>на тази улица</b>, and <b>в</b> (in): <b>в центъра</b>. Before в or ф, <b>в</b> becomes <b>във</b>: <b>във Варна</b>.</p>
    <h3>Short and full “the”</h3>
    <p>Masculine nouns have two forms of “the”. The subject takes <b>-ът</b>: <b>Магазинът е затворен.</b> Everywhere else it is <b>-а</b>: <b>в магазина</b>, <b>до парка</b>. You will hear <b>-а</b> in both, but write the difference.</p>
    <h3>Getting there</h3>
    <p><b>Отивам</b> = I am going. Transport takes <b>с</b>: <b>с автобус, с влак, с такси</b>. On foot is <b>пеша</b>.</p>`, [
    L('Places', [
      ['улица', 'street'],
      ['гара', 'station (train)', 'station', 'train station', 'railway station'],
      ['магазин', 'shop / store', 'shop', 'store'],
      ['банка', 'bank'],
      ['аптека', 'pharmacy / chemist', 'pharmacy', 'chemist', "chemist's"],
      ['училище', 'school'],
    ], [
      ['Къде е гарата?', 'Where is the station?', 'Where is the train station?', 'Where is the railway station?'],
      ['Аптеката е до банката.', 'The pharmacy is next to the bank.', 'The chemist is next to the bank.', "The chemist's is next to the bank.", 'The pharmacy is by the bank.'],
      ['Магазинът е затворен.', 'The shop is closed.', 'The store is closed.'],
      ['Училището е на тази улица.', 'The school is on this street.', 'The school is in this street.'],
      ['Има ли банка наблизо?', 'Is there a bank nearby?', 'Is there a bank near here?', 'Is there a bank close by?'],
    ]),
    L('Directions', [
      ['наляво', 'left / to the left', 'left', 'to the left'],
      ['надясно', 'right / to the right', 'right', 'to the right'],
      ['направо', 'straight on / straight ahead', 'straight on', 'straight ahead', 'straight'],
      ['близо', 'near / close', 'near', 'close', 'nearby'],
      ['далеч', 'far / far away', 'far', 'far away'],
      ['ъгъл', 'corner'],
    ], [
      ['Завийте наляво.', 'Turn left.', '~Завий наляво.'],
      ['После вървете направо.', 'Then go straight on.', 'Then walk straight ahead.', 'Then go straight ahead.', 'After that, go straight on.', '~После върви направо.'],
      ['Музеят е на ъгъла, вдясно.', 'The museum is on the corner, on the right.', 'The museum is on the corner, to the right.', 'The museum is at the corner, on the right.'],
      ['Далеч ли е центърът?', 'Is the centre far?', 'Is the centre far away?', 'Is the center far?', 'Is the town centre far?', 'Is the city centre far?'],
      ['Не, близо е.', 'No, it is near.', 'No, it is close.', 'No, it is nearby.', 'No, it is close by.'],
      ['Извинете, къде е пощата?', 'Excuse me, where is the post office?'],
    ]),
    L('Transport', [
      ['автобус', 'bus'],
      ['влак', 'train'],
      ['такси', 'taxi', 'cab'],
      ['метро', 'metro / underground', 'metro', 'underground', 'subway', 'tube'],
      ['спирка', 'stop (bus, tram)', 'stop', 'bus stop'],
      ['билет', 'ticket'],
    ], [
      ['Отивам на работа с автобус.', 'I go to work by bus.', 'I am going to work by bus.', '=С автобус отивам на работа.'],
      ['Влакът за Варна тръгва в осем.', 'The train to Varna leaves at eight.', 'The train for Varna leaves at eight.', 'The train to Varna departs at eight.', "The train to Varna leaves at eight o'clock."],
      ['Къде е спирката на метрото?', 'Where is the metro stop?', 'Where is the metro station?', 'Where is the underground station?', 'Where is the subway station?'],
      ['Един билет, моля.', 'One ticket, please.', 'A ticket, please.'],
      ['Да вземем такси.', "Let's take a taxi.", "Let's get a taxi.", "Let's take a cab."],
      ['Ходя на училище пеша.', 'I walk to school.', 'I go to school on foot.', '=Ходя пеша на училище.'],
    ]),
  ], { title: 'Изгубен турист', lines: [
    ['Туристът', 'Извинете, къде е музеят?', 'Excuse me, where is the museum?'],
    ['Жената', 'Далеч е. Вземете автобус номер девет.', 'It is far. Take bus number nine.'],
    ['Туристът', 'А къде е спирката?', 'And where is the stop?'],
    ['Жената', 'Вървете направо, после завийте наляво.', 'Go straight on, then turn left.'],
    ['Туристът', 'Благодаря! Колко струва билетът?', 'Thank you! How much is the ticket?'],
    ['Жената', 'Едно евро и шейсет цента.', 'One euro sixty.'],
  ], q: [['How does the tourist get to the museum?', ['By bus', 'On foot', 'By taxi']], ['Which bus?', ['Number nine', 'Number five', 'Number ten']], ['Where is the stop?', ['Straight on, then left', 'Straight on, then right', 'Next to the museum']]] }),

  U('Daily life', 'Everyday actions, languages and work', `
    <h3>No infinitive</h3>
    <p>Bulgarian has no “to read”. Dictionaries list the “I” form: <b>чета</b> = I read. After another verb, use <b>да</b> + a full form: <b>Искам да чета.</b> = I want to read. <b>Можеш ли да дойдеш?</b> = Can you come?</p>
    <h3>Three patterns</h3>
    <table><tr><td></td><td>чета</td><td>говоря</td><td>гледам</td></tr><tr><td>аз</td><td>чета</td><td>говоря</td><td>гледам</td></tr><tr><td>ти</td><td>четеш</td><td>говориш</td><td>гледаш</td></tr><tr><td>той, тя</td><td>чете</td><td>говори</td><td>гледа</td></tr><tr><td>ние</td><td>четем</td><td>говорим</td><td>гледаме</td></tr><tr><td>вие</td><td>четете</td><td>говорите</td><td>гледате</td></tr><tr><td>те</td><td>четат</td><td>говорят</td><td>гледат</td></tr></table>
    <h3>Jobs</h3>
    <p>No “a” before a job: <b>Аз съм учител.</b> Many jobs have a woman's form: <b>учител → учителка</b>, <b>студент → студентка</b>.</p>`, [
    L('Everyday actions', [
      ['работя', 'to work', 'I work', 'work'],
      ['чета', 'to read', 'I read', 'read'],
      ['пиша', 'to write', 'I write', 'write'],
      ['гледам', 'to watch / to look', 'to watch', 'to look', 'I watch', 'watch'],
      ['слушам', 'to listen', 'I listen', 'listen', 'to listen to'],
      ['правя', 'to do / to make', 'to do', 'to make', 'I do', 'I make'],
    ], [
      ['Какво правиш?', 'What are you doing?', 'What do you do?', '~Какво правите?'],
      ['Чета книга.', 'I am reading a book.', 'I read a book.'],
      ['Тя пише писмо на баба си.', 'She is writing a letter to her grandmother.', 'She is writing a letter to her grandma.', 'She writes a letter to her grandmother.', 'She writes a letter to her grandma.'],
      ['Вечер гледаме филм.', 'In the evening we watch a film.', 'We watch a film in the evening.', 'In the evenings we watch a film.', 'In the evening we watch a movie.', 'We watch a movie in the evening.', '=Гледаме филм вечер.'],
      ['Слушаш ли музика?', 'Do you listen to music?', 'Are you listening to music?'],
      ['Те работят много.', 'They work a lot.', 'They work hard.'],
    ]),
    L('Languages', [
      ['език', 'language / tongue', 'language', 'tongue'],
      ['говоря', 'to speak / to talk', 'to speak', 'to talk', 'I speak'],
      ['разбирам', 'to understand', 'I understand', 'understand'],
      ['уча', 'to learn / to study', 'to learn', 'to study', 'I learn', 'I study'],
      ['английски', 'English'],
      ['български', 'Bulgarian'],
    ], [
      ['Говориш ли английски?', 'Do you speak English?', 'Can you speak English?', '~Говорите ли английски?'],
      ['Говоря малко български.', 'I speak a little Bulgarian.', 'I speak some Bulgarian.', 'I speak a bit of Bulgarian.'],
      ['Не разбирам.', 'I do not understand.'],
      ['Уча български от една година.', 'I have been learning Bulgarian for a year.', 'I have been learning Bulgarian for one year.', 'I have been studying Bulgarian for a year.'],
      ['Какво значи тази дума?', 'What does this word mean?', 'What does that word mean?'],
      ['Българският език не е труден.', 'The Bulgarian language is not difficult.', 'Bulgarian is not difficult.', 'Bulgarian is not hard.', 'The Bulgarian language is not hard.'],
    ]),
    L('Work', [
      ['работа', 'work / job', 'work', 'job'],
      ['офис', 'office'],
      ['лекар', 'doctor'],
      ['учител', 'teacher'],
      ['студент', 'student'],
      ['фирма', 'company / firm', 'company', 'firm'],
    ], [
      ['Какво работиш?', 'What do you do?', 'What do you do for a living?', 'What is your job?', 'What work do you do?', '~Какво работите?'],
      ['Аз съм учител.', 'I am a teacher.', '~Аз съм учителка.', '~Учител съм.'],
      ['Той е студент по медицина.', 'He is a medical student.', 'He is a student of medicine.', 'He studies medicine.'],
      ['Работя в офис в центъра.', 'I work in an office in the centre.', 'I work in an office in the center.', 'I work in an office in the city centre.', 'I work in an office in town.'],
      ['Фирмата ни е малка.', 'Our company is small.', 'Our firm is small.'],
      ['Работата ми е интересна.', 'My job is interesting.', 'My work is interesting.'],
    ]),
  ], { title: 'Нова колежка', lines: [
    ['Георги', 'Здравей! Ти ли си новата колежка?', 'Hi! Are you the new colleague?'],
    ['Ема', 'Да, казвам се Ема. Аз съм от Англия.', 'Yes, my name is Emma. I am from England.'],
    ['Георги', 'Говориш много добре български!', 'You speak Bulgarian very well!'],
    ['Ема', 'Благодаря. Уча от три години.', 'Thank you. I have been learning for three years.'],
    ['Георги', 'Какво работиш във фирмата?', 'What do you do in the company?'],
    ['Ема', 'Пиша текстове на английски.', 'I write texts in English.'],
  ], q: [['Where is Emma from?', ['England', 'Bulgaria', 'Greece']], ['How long has she been learning Bulgarian?', ['Three years', 'One year', 'Ten years']], ['What does she do at work?', ['She writes texts in English', 'She teaches Bulgarian', 'She is a doctor']]] }),

  U('Shopping', 'Colours, clothes and prices', `
    <h3>Adjectives match</h3>
    <p>An adjective takes the gender of its noun: <b>червен</b> пуловер, <b>червена</b> рокля, <b>червено</b> яке, <b>червени</b> обувки.</p>
    <h3>“The” goes on the adjective</h3>
    <p>When an adjective comes first, it takes the ending for “the”: <b>новата рокля</b> = the new dress, <b>бялото яке</b>, <b>черните обувки</b>. A masculine adjective takes <b>-ият</b> (subject) or <b>-ия</b>: <b>Сивият пуловер е мой.</b> <b>Харесвам сивия пуловер.</b></p>
    <h3>In the shop</h3>
    <p><b>Мога ли да пробвам…?</b> = Can I try on…? <b>Имате ли по-голям размер?</b> = Do you have a bigger size? <b>по-</b> + adjective = “more”: <b>по-евтин</b> = cheaper.</p>`, [
    L('Colours', [
      ['червен', 'red'],
      ['зелен', 'green'],
      ['жълт', 'yellow'],
      ['бял', 'white'],
      ['черен', 'black'],
      ['сив', 'grey / gray', 'grey', 'gray'],
    ], [
      ['Колата ми е червена.', 'My car is red.'],
      ['Небето е синьо.', 'The sky is blue.'],
      ['Тревата е зелена.', 'The grass is green.'],
      ['Искам черна чанта.', 'I want a black bag.', 'I would like a black bag.', 'I want a black handbag.'],
      ['Котката ни е бяла.', 'Our cat is white.'],
      ['Харесвам жълтия цвят.', 'I like the colour yellow.', 'I like yellow.', 'I like the yellow colour.', 'I like the color yellow.'],
      ['Днес небето е сиво.', 'Today the sky is grey.', 'The sky is grey today.', '=Небето днес е сиво.'],
    ]),
    L('Clothes', [
      ['рокля', 'dress'],
      ['риза', 'shirt'],
      ['панталон', 'trousers / pants', 'trousers', 'pants'],
      ['обувки', 'shoes'],
      ['яке', 'jacket'],
      ['пуловер', 'jumper / sweater', 'jumper', 'sweater', 'pullover'],
    ], [
      ['Тази рокля е много хубава.', 'This dress is very nice.', 'This dress is very pretty.', 'This dress is lovely.', 'This dress is very beautiful.'],
      ['Търся бяла риза.', 'I am looking for a white shirt.'],
      ['Мога ли да пробвам този панталон?', 'Can I try on these trousers?', 'May I try on these trousers?', 'Can I try these trousers on?', 'Can I try on these pants?', 'Can I try these pants on?'],
      ['Обувките са малко малки.', 'The shoes are a bit small.', 'The shoes are a little small.', 'The shoes are slightly small.'],
      ['Вземи си яке, студено е.', 'Take a jacket, it is cold.', 'Take your jacket, it is cold.', 'Bring a jacket, it is cold.'],
      ['Сивият пуловер е мой.', 'The grey sweater is mine.', 'The grey jumper is mine.', 'The gray sweater is mine.'],
    ]),
    L('Paying', [
      ['плащам', 'to pay', 'I pay', 'pay'],
      ['карта', 'card / map', 'card', 'map'],
      ['пари', 'money'],
      ['размер', 'size'],
      ['каса', 'till / checkout', 'till', 'checkout', 'cash desk'],
      ['купувам', 'to buy', 'I buy', 'buy'],
    ], [
      ['Мога ли да платя с карта?', 'Can I pay by card?', 'May I pay by card?', 'Can I pay with a card?', 'Can I pay by credit card?'],
      ['Какъв размер носите?', 'What size do you wear?', 'What size are you?', '~Какъв размер носиш?'],
      ['Плащате на касата.', 'You pay at the till.', 'You pay at the checkout.', 'You pay at the cash desk.', 'Pay at the checkout.'],
      ['Нямам пари в брой.', 'I do not have cash.', 'I have no cash.', 'I do not have any cash.'],
      ['Купувам подарък за сестра си.', 'I am buying a present for my sister.', 'I am buying a gift for my sister.', 'I buy a present for my sister.'],
      ['Имате ли по-голям размер?', 'Do you have a bigger size?', 'Do you have a larger size?', 'Have you got a bigger size?'],
    ]),
  ], { title: 'Червената рокля', lines: [
    ['Продавачка', 'Мога ли да ви помогна?', 'Can I help you?'],
    ['Деси', 'Да, търся рокля за сватба.', 'Yes, I am looking for a dress for a wedding.'],
    ['Продавачка', 'Харесва ли ви тази червена рокля?', 'Do you like this red dress?'],
    ['Деси', 'Много е хубава! Мога ли да я пробвам?', 'It is very nice! Can I try it on?'],
    ['Продавачка', 'Разбира се. Какъв размер носите?', 'Of course. What size do you wear?'],
    ['Деси', 'Трийсет и осми. Колко струва?', 'Thirty-eight. How much is it?'],
  ], q: [['What is Desi looking for?', ['A dress for a wedding', 'Shoes for work', 'A jacket']], ['What colour is the dress?', ['Red', 'White', 'Black']], ['What size does Desi wear?', ['Thirty-eight', 'Thirty-six', 'Forty']]] }),

  U('Home and routine', 'Your home, your day and telling the time', `
    <h3>Telling the time</h3>
    <p><b>Колко е часът?</b> = What time is it? <b>Часът е осем.</b> = It is eight. “At” is <b>в</b>: <b>в седем часа</b>, <b>в осем и половина</b> (8:30), <b>в девет и петнайсет</b> (9:15), <b>в десет без десет</b> (9:50).</p>
    <h3>Verbs with се and си</h3>
    <p>Some verbs carry a small word: <b>мия се</b> = I wash (myself), <b>обличам се</b> = I get dressed, <b>лягам си</b> = I go to bed. <b>Се</b> and <b>си</b> never start a sentence: <b>Казвам се Иван</b>, but <b>Аз се казвам Иван</b>.</p>
    <h3>Commands</h3>
    <p>Add <b>-и</b> or <b>-й</b> for one person, <b>-ете</b> or <b>-йте</b> for several or polite: <b>Отвори прозореца!</b> <b>Отворете прозореца!</b> <b>Ставай!</b></p>`, [
    L('My home', [
      ['апартамент', 'flat / apartment', 'flat', 'apartment'],
      ['стая', 'room'],
      ['кухня', 'kitchen'],
      ['баня', 'bathroom'],
      ['легло', 'bed'],
      ['прозорец', 'window'],
    ], [
      ['Живеем в малък апартамент.', 'We live in a small flat.', 'We live in a small apartment.'],
      ['Апартаментът има три стаи.', 'The flat has three rooms.', 'The apartment has three rooms.'],
      ['Мама готви в кухнята.', 'Mum is cooking in the kitchen.', 'Mom is cooking in the kitchen.', 'Mum cooks in the kitchen.', 'Mom cooks in the kitchen.'],
      ['Банята е до спалнята.', 'The bathroom is next to the bedroom.', 'The bathroom is beside the bedroom.'],
      ['Котката спи на леглото.', 'The cat is sleeping on the bed.', 'The cat sleeps on the bed.'],
      ['Отвори прозореца, моля.', 'Open the window, please.', 'Please open the window.', '~Отворете прозореца, моля.'],
    ]),
    L('My day', [
      ['ставам', 'to get up / to stand up', 'to get up', 'to stand up', 'I get up'],
      ['закуска', 'breakfast'],
      ['обяд', 'lunch'],
      ['вечеря', 'dinner / supper', 'dinner', 'supper'],
      ['душ', 'shower'],
      ['лягам си', 'to go to bed', 'I go to bed'],
    ], [
      ['Ставам в седем часа.', 'I get up at seven.', "I get up at seven o'clock.", '=В седем часа ставам.'],
      ['На закуска ям баница.', 'For breakfast I eat banitsa.', 'I eat banitsa for breakfast.', 'I have banitsa for breakfast.', '=Ям баница на закуска.'],
      ['Първо си вземам душ.', 'First I take a shower.', 'First I have a shower.', 'First, I take a shower.'],
      ['Обядът е в един часа.', "Lunch is at one o'clock.", 'Lunch is at one.'],
      ['Вечерята е готова!', 'Dinner is ready!', 'Supper is ready!'],
      ['Лягам си в единайсет.', 'I go to bed at eleven.', "I go to bed at eleven o'clock.", '=В единайсет си лягам.'],
    ]),
    L('Telling the time', [
      ['час', "hour / o'clock / lesson", 'hour', "o'clock", 'lesson'],
      ['половина', 'half'],
      ['минута', 'minute'],
      ['рано', 'early'],
      ['късно', 'late'],
      ['часовник', 'clock / watch', 'clock', 'watch'],
    ], [
      ['Колко е часът?', 'What time is it?', 'What is the time?'],
      ['Часът е осем и половина.', 'It is half past eight.', 'It is eight thirty.', 'It is half eight.'],
      ['Влакът тръгва след десет минути.', 'The train leaves in ten minutes.', 'The train departs in ten minutes.'],
      ['Още е рано.', 'It is still early.'],
      ['Вече е късно, лека нощ.', 'It is already late, good night.', 'It is late now, good night.', 'It is late already, good night.'],
      ['Часовникът ми не работи.', 'My watch does not work.', 'My watch is not working.', 'My clock is not working.', 'My clock does not work.'],
    ]),
  ], { title: 'Ставай!', lines: [
    ['Майката', 'Петре, ставай! Часът е седем и половина.', 'Petar, get up! It is half past seven.'],
    ['Петър', 'Още е рано, мамо.', 'It is still early, Mum.'],
    ['Майката', 'Не е рано. Училището започва в осем.', 'It is not early. School starts at eight.'],
    ['Петър', 'Добре, добре. Къде е закуската?', 'All right, all right. Where is breakfast?'],
    ['Майката', 'На масата в кухнята. Първо си вземи душ!', 'On the table in the kitchen. Take a shower first!'],
    ['Петър', 'Нямам време за душ!', 'I have no time for a shower!'],
  ], q: [['What time is it?', ['Half past seven', 'Eight o\'clock', 'Seven o\'clock']], ['When does school start?', ['At eight', 'At half past seven', 'At nine']], ['Where is breakfast?', ['On the kitchen table', 'In his room', 'At school']]] }),

  U('Weather and free time', 'Seasons, weather and hobbies', `
    <h3>Weather without “it”</h3>
    <p>Bulgarian needs no “it”: <b>Студено е.</b> = It is cold. <b>Вали дъжд.</b> = It is raining. <b>Вали сняг.</b> = It is snowing. <b>Духа вятър.</b> = It is windy.</p>
    <h3>Seasons</h3>
    <p>“In winter” is <b>през зимата</b> or just <b>зимата</b>; also <b>през лятото, през пролетта, през есента</b>.</p>
    <h3>I like to</h3>
    <p><b>Обичам да</b> + verb: <b>Обичам да танцувам.</b> = I love dancing. To say you like something, Bulgarian often turns it round: <b>Харесва ми.</b> = I like it (literally “it pleases me”).</p>`, [
    L('Weather', [
      ['дъжд', 'rain'],
      ['сняг', 'snow'],
      ['слънце', 'sun'],
      ['вятър', 'wind'],
      ['студено', 'cold (it is cold)', 'cold', 'it is cold'],
      ['топло', 'warm (it is warm)', 'warm', 'it is warm'],
    ], [
      ['Днес вали дъжд.', 'It is raining today.', 'Today it is raining.', 'It rains today.'],
      ['През зимата вали сняг.', 'It snows in winter.', 'In winter it snows.', 'It snows in the winter.'],
      ['Слънцето грее.', 'The sun is shining.', 'The sun shines.'],
      ['Духа силен вятър.', 'A strong wind is blowing.', 'There is a strong wind.', 'It is very windy.'],
      ['Студено ли ти е?', 'Are you cold?', '~Студено ли ви е?'],
      ['В стаята е топло.', 'It is warm in the room.', 'The room is warm.', '=Топло е в стаята.'],
    ]),
    L('Seasons', [
      ['зима', 'winter'],
      ['пролет', 'spring'],
      ['лято', 'summer'],
      ['есен', 'autumn / fall', 'autumn', 'fall'],
      ['море', 'sea / seaside', 'sea', 'seaside'],
      ['планина', 'mountain / mountains', 'mountain', 'mountains'],
    ], [
      ['Лятото ходим на море.', 'In summer we go to the seaside.', 'In summer we go to the sea.', 'We go to the sea in summer.', 'We go to the seaside in the summer.', 'In the summer we go to the seaside.'],
      ['През зимата караме ски в планината.', 'In winter we ski in the mountains.', 'We go skiing in the mountains in winter.', 'In winter we go skiing in the mountains.', 'In the winter we ski in the mountains.'],
      ['Пролетта е любимият ми сезон.', 'Spring is my favourite season.', 'Spring is my favorite season.'],
      ['Есента в София е красива.', 'Autumn in Sofia is beautiful.', 'Fall in Sofia is beautiful.', 'Autumn in Sofia is lovely.'],
      ['Морето е топло през август.', 'The sea is warm in August.'],
    ]),
    L('Hobbies', [
      ['обичам', 'to love / to like', 'to love', 'to like', 'I love', 'I like'],
      ['спорт', 'sport / sports', 'sport', 'sports'],
      ['футбол', 'football / soccer', 'football', 'soccer'],
      ['танцувам', 'to dance', 'I dance', 'dance'],
      ['разходка', 'walk / stroll', 'walk', 'stroll'],
      ['книга', 'book'],
    ], [
      ['Обичам да чета книги.', 'I love reading books.', 'I like reading books.', 'I love to read books.', 'I like to read books.'],
      ['Синът ми играе футбол.', 'My son plays football.', 'My son plays soccer.', 'My son is playing football.'],
      ['Тя танцува много добре.', 'She dances very well.'],
      ['Хайде на разходка в парка!', "Let's go for a walk in the park!", "Let's take a walk in the park!"],
      ['Какъв спорт обичаш?', 'What sport do you like?', 'Which sport do you like?', 'What sports do you like?', '~Какъв спорт обичате?'],
      ['Харесва ми тази книга.', 'I like this book.', 'I like that book.', '=Тази книга ми харесва.'],
    ]),
  ], { title: 'Събота', lines: [
    ['Ани', 'Какво ще правиш в събота?', 'What are you doing on Saturday?'],
    ['Стефан', 'Ако е топло, ще ходя на планина.', 'If it is warm, I will go to the mountains.'],
    ['Ани', 'Но в събота ще вали дъжд!', 'But it will rain on Saturday!'],
    ['Стефан', 'Тогава ще чета книга вкъщи.', 'Then I will read a book at home.'],
    ['Ани', 'Скучно! Хайде да танцуваме вечерта.', 'Boring! Let us go dancing in the evening.'],
    ['Стефан', 'Аз не танцувам добре, но добре, хайде.', 'I do not dance well, but all right, let us go.'],
  ], q: [['What will the weather be like on Saturday?', ['Rainy', 'Sunny', 'Snowy']], ['What does Ani suggest?', ['Dancing in the evening', 'Reading at home', 'Going to the sea']], ['Does Stefan dance well?', ['No', 'Yes, very well', 'He does not say']]] }),

  U('Past and future', 'What you did and what you are going to do', `
    <h3>The past: аз бях, аз ходих</h3>
    <p>For finished events, Bulgarian uses the simple past (the aorist). Most “I” forms end in <b>-х</b>: <b>бях</b> (I was), <b>ходих</b> (I went), <b>видях</b> (I saw), <b>купих</b> (I bought). “You” and “he, she” drop the <b>-х</b>: <b>ти ходи, той ходи</b>; “we” is <b>ходихме</b>, “they” <b>ходиха</b>.</p>
    <h3>The future: ще</h3>
    <p>Put <b>ще</b> before the present form, for every person: <b>ще чета</b> = I will read, <b>ще дойдеш</b> = you will come. “Will not” is <b>няма да</b>: <b>Няма да дойда.</b></p>
    <h3>When</h3>
    <p><b>вчера</b> (yesterday), <b>снощи</b> (last night), <b>миналата седмица</b> (last week); <b>утре</b> (tomorrow), <b>довечера</b> (tonight), <b>следващата година</b> (next year).</p>`, [
    L('Yesterday', [
      ['вчера', 'yesterday'],
      ['снощи', 'last night'],
      ['бях', 'I was'],
      ['ходих', 'I went'],
      ['видях', 'I saw'],
      ['купих', 'I bought'],
    ], [
      ['Вчера бях на кино.', 'Yesterday I was at the cinema.', 'I was at the cinema yesterday.', 'Yesterday I went to the cinema.', 'I went to the cinema yesterday.', 'I went to the movies yesterday.', '=Бях на кино вчера.'],
      ['Снощи ходих на концерт.', 'Last night I went to a concert.', 'I went to a concert last night.', '=Ходих на концерт снощи.'],
      ['Видях Иван в магазина.', 'I saw Ivan in the shop.', 'I saw Ivan at the shop.', 'I saw Ivan in the store.'],
      ['Какво прави вчера?', 'What did you do yesterday?', '~Какво правихте вчера?'],
      ['Купих си нови обувки.', 'I bought myself new shoes.', 'I bought new shoes.', 'I bought some new shoes.', 'I bought myself some new shoes.'],
      ['Къде беше в неделя?', 'Where were you on Sunday?', '~Къде бяхте в неделя?'],
    ]),
    L('Tomorrow', [
      ['утре', 'tomorrow'],
      ['ще', 'will'],
      ['следващ', 'next'],
      ['план', 'plan'],
      ['почивка', 'holiday / rest / break', 'holiday', 'rest', 'break', 'vacation'],
      ['пътувам', 'to travel', 'I travel', 'travel'],
    ], [
      ['Утре ще ти се обадя.', 'I will call you tomorrow.', 'I will ring you tomorrow.', 'Tomorrow I will call you.', 'I will phone you tomorrow.', '=Ще ти се обадя утре.'],
      ['Следващата седмица пътуваме за Гърция.', 'Next week we are travelling to Greece.', 'Next week we are going to Greece.', 'We are travelling to Greece next week.', 'We are going to Greece next week.', 'Next week we travel to Greece.', 'We are traveling to Greece next week.'],
      ['Какви са плановете ти за лятото?', 'What are your plans for the summer?', 'What are your summer plans?'],
      ['Ще ходим на почивка в планината.', 'We will go on holiday in the mountains.', 'We are going on holiday to the mountains.', 'We will go on vacation in the mountains.', 'We will go on holiday to the mountains.'],
      ['Ще бъдеш ли вкъщи довечера?', 'Will you be at home tonight?', 'Will you be home tonight?', 'Will you be at home this evening?', '~Ще бъдете ли вкъщи довечера?'],
      ['Няма да дойда утре.', 'I will not come tomorrow.', 'I am not coming tomorrow.', '=Утре няма да дойда.'],
    ]),
    L('A trip', [
      ['пътуване', 'journey / trip', 'journey', 'trip'],
      ['куфар', 'suitcase'],
      ['летище', 'airport'],
      ['самолет', 'plane / aeroplane', 'plane', 'aeroplane', 'airplane'],
      ['хотел', 'hotel'],
      ['снимка', 'photo / picture', 'photo', 'picture', 'photograph'],
    ], [
      ['Пътуването беше дълго.', 'The journey was long.', 'The trip was long.'],
      ['Куфарът ми е много тежък.', 'My suitcase is very heavy.'],
      ['Самолетът излита в шест.', 'The plane takes off at six.', 'The plane leaves at six.', "The plane takes off at six o'clock."],
      ['Ще те чакам на летището.', 'I will wait for you at the airport.', 'I will be waiting for you at the airport.'],
      ['Хотелът беше близо до плажа.', 'The hotel was near the beach.', 'The hotel was close to the beach.'],
      ['Направихме много снимки.', 'We took a lot of photos.', 'We took many pictures.', 'We took lots of photos.', 'We took a lot of pictures.', 'We took many photos.'],
    ]),
  ], { title: 'След ваканцията', lines: [
    ['Елена', 'Здравей, Иване! Къде беше миналата седмица?', 'Hi, Ivan! Where were you last week?'],
    ['Иван', 'Бях на почивка в Гърция.', 'I was on holiday in Greece.'],
    ['Елена', 'Хубаво ли беше?', 'Was it nice?'],
    ['Иван', 'Много! Хотелът беше на плажа и всеки ден ядохме риба.', 'Very! The hotel was on the beach and we ate fish every day.'],
    ['Елена', 'Аз ще ходя на море през август.', 'I am going to the seaside in August.'],
    ['Иван', 'Ще ти дам името на хотела. Ще ти хареса!', 'I will give you the name of the hotel. You will like it!'],
  ], q: [['Where was Ivan last week?', ['In Greece', 'In the mountains', 'In Sofia']], ['What did he eat every day?', ['Fish', 'Banitsa', 'Meat']], ['When is Elena going to the sea?', ['In August', 'Next week', 'In June']]] }),
);
Object.assign(C.gloss, {
  'иване': 'Ivan (name, calling him)', 'иван': 'Ivan (name)', 'добро': 'good', 'утро': 'morning', 'мамо': 'Mum (calling her)', 'мама': 'mum / mom',
  'добър': 'good', 'ден': 'day', 'вечер': 'evening / in the evening', 'господин': 'Mr / sir', 'петров': 'Petrov (surname)', 'госпожо': 'madam (calling her)',
  'как': 'how', 'си': 'are (you) / oneself / own', 'добре': 'well / fine / all right', 'казвам': 'I call / I say (казвам се = my name is)', 'се': 'oneself (reflexive)',
  'казваш': '(you) call / say', 'казва': '(he, she) says / calls', 'мария': 'Maria (name)', 'съм': '(I) am', 'ли': 'question word (yes / no)', 'петър': 'Petar (name)',
  'е': 'is', 'елена': 'Elena (name)', 'а': 'and / but / while', 'георги': 'Georgi (name)', 'приятно': 'pleasant / nice', 'ми': 'my / me / to me',
  'също': 'also / too', 'софия': 'Sofia', 'пловдив': 'Plovdiv', 'красив': 'beautiful', 'красива': 'beautiful', 'малка': 'small / little', 'малък': 'small / little',
  'малки': 'small / little', 'малко': 'a little / a bit / small', 'това': 'this / that / it', 'имам': '(I) have', 'имаш': '(you) have', 'има': '(he, she) has / there is',
  'имаме': '(we) have', 'имате': '(you) have', 'имат': '(they) have', 'нямам': "(I) don't have", 'няма': "there isn't / won't (няма да)", 'и': 'and / also',
  'синът': 'the son', 'на': 'on / at / to / of', 'години': 'years', 'година': 'year', 'живее': '(he, she) lives', 'живеем': '(we) live', 'в': 'in / at / on (days)',
  'бургас': 'Burgas', 'мой': 'my / mine (m.)', 'приятелката': 'the girlfriend / the friend (woman)', 'ани': 'Ani (name)', 'те': 'they / you (object)',
  'мъжът': 'the husband / the man', 'ѝ': 'her / to her', 'гърция': 'Greece', 'работи': '(he, she) works', 'работят': '(they) work', 'работиш': '(you) work',
  'детето': 'the child', 'спи': '(he, she) sleeps', 'баба': 'grandmother / grandma', 'стара': 'old', 'но': 'but', 'много': 'very / a lot / many',
  'весела': 'cheerful', 'дълга': 'long', 'дълго': 'long', 'черна': 'black', 'новият': 'the new', 'нови': 'new', 'ни': 'our / us', 'съсед': 'neighbour',
  'дядо': 'grandfather / grandpa', 'едно': 'one / a (n.)', 'една': 'one / a (f.)', 'един': 'one / a (m.)', 'две': 'two', 'пиеш': '(you) drink', 'пия': '(I) drink',
  'пиете': '(you) drink', 'с': 'with / by', 'без': 'without / to (the hour)', 'искате': '(you) want', 'чаша': 'glass / cup', 'портокалов': 'orange (adj.)',
  'кафето': 'the coffee', 'горещо': 'hot', 'шопска': 'shopska (salad of tomato, cucumber and cheese)', 'не': 'no / not', 'ям': '(I) eat',
  'рибата': 'the fish', 'вкусна': 'tasty', 'вкусно': 'tasty', 'супата': 'the soup', 'студена': 'cold', 'бяло': 'white', 'какво': 'what',
  'може': 'can / may / possible', 'менюто': 'the menu', 'сметката': 'the bill', 'за': 'for / to / about', 'всичко': 'everything / all', 'беше': 'was / (you) were',
  'котки': 'cats', 'котката': 'the cat', 'групата': 'the group', 'души': 'people (after a number)', 'чакат': '(they) wait', 'отвън': 'outside',
  'днес': 'today', 'видим': 'see (ще се видим = see you)', 'сме': '(we) are', 'вкъщи': 'at home / home', 'седмицата': 'the week', 'седем': 'seven',
  'дни': 'days', 'курсът': 'the course', 'хлябът': 'the bread', 'петдесет': 'fifty', 'цента': 'cents', 'скъпо': 'expensive', 'ябълките': 'the apples',
  'са': '(they) are', 'евтини': 'cheap', 'струват': '(they) cost', 'доматите': 'the tomatoes', 'къде': 'where', 'гарата': 'the station',
  'аптеката': 'the pharmacy', 'до': 'next to / to / until', 'банката': 'the bank', 'магазинът': 'the shop', 'магазина': 'the shop', 'затворен': 'closed',
  'училището': 'the school', 'тази': 'this (f.)', 'този': 'this (m.)', 'наблизо': 'nearby', 'завийте': 'turn!', 'после': 'then / after that',
  'вървете': 'walk! / go!', 'музеят': 'the museum', 'ъгъла': 'the corner', 'вдясно': 'on the right', 'центърът': 'the centre', 'центъра': 'the centre',
  'извинете': 'excuse me / sorry', 'пощата': 'the post office', 'отивам': "(I) go / I'm going", 'влакът': 'the train', 'варна': 'Varna', 'тръгва': '(it) leaves',
  'осем': 'eight', 'спирката': 'the stop', 'метрото': 'the metro', 'да': "yes / to (before a verb) / let's", 'вземем': '(we) take', 'ходя': '(I) go / walk',
  'пеша': 'on foot', 'правиш': '(you) do / make', 'прави': '(he, she) does / (you) did', 'пише': '(he, she) writes', 'писмо': 'letter', 'гледаме': '(we) watch',
  'филм': 'film / movie', 'слушаш': '(you) listen', 'музика': 'music', 'говориш': '(you) speak', 'значи': 'means', 'дума': 'word',
  'българският': 'the Bulgarian', 'труден': 'difficult / hard', 'по': 'in / on / along / of (subject)', 'медицина': 'medicine', 'фирмата': 'the company',
  'работата': 'the work / the job', 'интересна': 'interesting', 'колата': 'the car', 'червена': 'red', 'небето': 'the sky', 'синьо': 'blue',
  'тревата': 'the grass', 'зелена': 'green', 'чанта': 'bag / handbag', 'бяла': 'white', 'харесвам': '(I) like', 'жълтия': 'the yellow', 'цвят': 'colour',
  'сиво': 'grey', 'хубава': 'nice / pretty', 'търся': "(I) look for / I'm looking for", 'мога': '(I) can', 'пробвам': '(I) try / try on', 'обувките': 'the shoes',
  'вземи': 'take!', 'сивият': 'the grey', 'платя': '(I) pay (да платя)', 'какъв': 'what / what kind of (m.)', 'носите': '(you) wear / carry',
  'плащате': '(you) pay', 'касата': 'the till / the checkout', 'брой': 'number / count (в брой = in cash)', 'подарък': 'present / gift',
  'по-голям': 'bigger / larger', 'апартаментът': 'the flat', 'стаи': 'rooms', 'готви': '(he, she) cooks', 'кухнята': 'the kitchen', 'банята': 'the bathroom',
  'спалнята': 'the bedroom', 'леглото': 'the bed', 'отвори': 'open!', 'прозореца': 'the window', 'часа': "o'clock / hours", 'баница': 'banitsa (cheese pastry)',
  'първо': 'first', 'вземам': '(I) take', 'обядът': 'the lunch', 'вечерята': 'the dinner', 'готова': 'ready', 'лягам': '(I) lie down (лягам си = I go to bed)',
  'единайсет': 'eleven', 'часът': "the hour / the time (o'clock)", 'след': 'after / in (time)', 'минути': 'minutes', 'още': 'still / more / yet',
  'вече': 'already / now / any more', 'лека': 'light / easy (лека нощ = good night)', 'нощ': 'night', 'часовникът': 'the watch / the clock',
  'вали': '(it) rains / falls', 'през': 'in / during / through', 'зимата': 'the winter', 'слънцето': 'the sun', 'грее': '(it) shines', 'духа': '(it) blows',
  'силен': 'strong', 'стаята': 'the room', 'лятото': 'the summer / in summer', 'ходим': '(we) go', 'караме': '(we) ride / drive (караме ски = we ski)',
  'ски': 'skis / skiing', 'планината': 'the mountains', 'пролетта': 'the spring', 'любимият': 'the favourite', 'сезон': 'season', 'есента': 'the autumn',
  'морето': 'the sea', 'август': 'August', 'книги': 'books', 'играе': '(he, she) plays', 'танцува': '(he, she) dances', 'хайде': "come on / let's",
  'парка': 'the park', 'обичаш': '(you) love / like', 'харесва': '(it) pleases (харесва ми = I like it)', 'кино': 'cinema / movies', 'концерт': 'concert',
  'обадя': '(I) call / phone (ще ти се обадя)', 'следващата': 'the next', 'пътуваме': '(we) travel', 'какви': 'what / what kind of (pl.)', 'плановете': 'the plans',
  'бъдеш': '(you) be (ще бъдеш = you will be)', 'довечера': 'tonight / this evening', 'дойда': '(I) come (да дойда)', 'пътуването': 'the journey',
  'куфарът': 'the suitcase', 'тежък': 'heavy', 'самолетът': 'the plane', 'излита': '(it) takes off', 'шест': 'six', 'чакам': '(I) wait', 'летището': 'the airport',
  'хотелът': 'the hotel', 'плажа': 'the beach', 'направихме': '(we) made / did / took (photos)', 'снимки': 'photos', 'ще': 'will',
});
})();
